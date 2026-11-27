import type { Metadata } from "next";
import { AuthPage } from "@/components/auth-page";

export const metadata: Metadata = { title: "Create Account" };

export default function CreateAccountPage() {
  return <AuthPage mode="signup" />;
}
