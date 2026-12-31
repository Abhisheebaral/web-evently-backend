import type { Metadata } from "next";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in | Evently" };

export default function LoginPage() {
  return (
    <AuthFrame
      eyebrow="Welcome back"
      title="Log in to your events"
      image="/images/login.png"
    >
      <LoginForm />
      <p className="mt-6 text-center text-sm text-muted">
        New to Evently?{" "}
        <Link href="/register" className="font-semibold text-ink underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </AuthFrame>
  );
}