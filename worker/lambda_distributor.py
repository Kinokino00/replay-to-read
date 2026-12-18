"""
M4 Lambda distributor (replaces M1's distributor.py on the EC2).

Fired by EventBridge every minute. Spawn pass only:
  1. SELECT jobs WHERE status='pending'
  2. ensure the job has a linked job_sessions row (sets jobs.current_session_id)
  3. skip if that session already has fargate_task_arn (idempotency — the Lambda
     is stateless, so the DB remembers what was already launched)
  4. ecs.run_task (one Fargate task per job, fire-and-forget)
  5. stamp job_sessions.fargate_task_arn

Imports only boto3 + supabase. The OpenAI key is forwarded to the task via
containerOverrides, never used here. Stuck-job recovery / cleanup = v2.
"""
import os

import boto3
from supabase import create_client

SUPABASE_URL = os.environ["SUPABASE_URL"]
SUPABASE_SECRET_KEY = os.environ["SUPABASE_SECRET_KEY"]
OPENAI_API_KEY = os.environ["OPENAI_API_KEY"]
ECS_CLUSTER = os.environ["ECS_CLUSTER"]
TASK_DEFINITION = os.environ["TASK_DEFINITION"]
SUBNETS = [s.strip() for s in os.environ["SUBNETS"].split(",") if s.strip()]
SECURITY_GROUPS = [s.strip() for s in os.environ.get("SECURITY_GROUPS", "").split(",") if s.strip()]
CONTAINER_NAME = os.environ.get("CONTAINER_NAME", "worker")

db = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY)
ecs = boto3.client("ecs")


def _ensure_session(job_id: str) -> str:
    job = db.table("jobs").select("current_session_id").eq("id", job_id).single().execute().data
    if job.get("current_session_id"):
        return job["current_session_id"]
    row = db.table("job_sessions").insert({"job_id": job_id, "session_number": 1}).execute().data[0]
    # The easy-to-miss link: without it worker.py crashes on update_session(None).
    db.table("jobs").update({"current_session_id": row["id"]}).eq("id", job_id).execute()
    return row["id"]


def _run_task(job_id: str) -> str:
    net = {"subnets": SUBNETS, "assignPublicIp": "ENABLED"}
    if SECURITY_GROUPS:
        net["securityGroups"] = SECURITY_GROUPS
    resp = ecs.run_task(
        cluster=ECS_CLUSTER,
        taskDefinition=TASK_DEFINITION,
        launchType="FARGATE",
        count=1,
        networkConfiguration={"awsvpcConfiguration": net},
        overrides={"containerOverrides": [{
            "name": CONTAINER_NAME,
            "environment": [
                {"name": "JOB_ID", "value": job_id},
                {"name": "SUPABASE_URL", "value": SUPABASE_URL},
                {"name": "SUPABASE_SECRET_KEY", "value": SUPABASE_SECRET_KEY},
                {"name": "OPENAI_API_KEY", "value": OPENAI_API_KEY},
            ],
        }]},
    )
    if resp.get("failures") or not resp.get("tasks"):
        raise RuntimeError(f"run_task failed: {resp.get('failures')}")
    return resp["tasks"][0]["taskArn"]


def handler(event, context):
    pending = db.table("jobs").select("id").eq("status", "pending").execute().data
    spawned, skipped, errors = [], [], []
    for row in pending:
        job_id = row["id"]
        try:
            session_id = _ensure_session(job_id)
            sess = db.table("job_sessions").select("fargate_task_arn").eq("id", session_id).single().execute().data
            if sess.get("fargate_task_arn"):
                skipped.append(job_id)
                continue
            arn = _run_task(job_id)
            db.table("job_sessions").update({"fargate_task_arn": arn}).eq("id", session_id).execute()
            spawned.append(job_id)
            print(f"spawned {job_id} -> {arn}", flush=True)
        except Exception as e:  # one bad job must not block the rest
            errors.append(job_id)
            print(f"error spawning {job_id}: {e}", flush=True)
    result = {"pending": len(pending), "spawned": spawned, "skipped": skipped, "errors": errors}
    print(result, flush=True)
    return result
