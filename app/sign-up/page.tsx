import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = { title: "Sign up — Video Speed Reader" };

export default function SignUpPage() {
  return <AuthForm mode="signup" />;
}
