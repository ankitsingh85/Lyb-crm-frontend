import type { Metadata } from "next";
import { AuthPage } from "@/components/auth-page";

export const metadata: Metadata = { title: "Log In" };

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
