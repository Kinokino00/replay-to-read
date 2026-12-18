-- M4: idempotency for the stateless Lambda distributor.
-- The Lambda only spawns jobs whose current session has no task ARN yet.
ALTER TABLE job_sessions ADD COLUMN IF NOT EXISTS fargate_task_arn TEXT;
CREATE INDEX IF NOT EXISTS idx_job_sessions_unspawned
  ON job_sessions (id) WHERE fargate_task_arn IS NULL;
