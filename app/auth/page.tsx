import { redirect } from "next/navigation";

// Legacy path from the previous version of the app.
export default function LegacyAuthPage() {
  redirect("/sign-in");
}
