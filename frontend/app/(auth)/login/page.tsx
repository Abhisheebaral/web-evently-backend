import type { Metadata } from "next";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in | Evently" };

export default function LoginPage() {
  return (
    <AuthFrame
      eyebrow="Your next chapter awaits"
      title="Welcome back."
      subtitle="Sign in to plan your next beautiful gathering."
      image="/images/couple.jpg"
    >
      <LoginForm />
      <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
        New to Evently?
        <Link href="/register" className="border-b border-muted/40 pb-1 font-semibold text-ink">
          Create an account →
        </Link>
      </p>
    </AuthFrame>
  );
}