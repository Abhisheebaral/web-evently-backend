import type { Metadata } from "next";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Forgot password | Evently" };

export default function ForgetPasswordPage() {
  return (
    <AuthFrame
      eyebrow="Account help"
      title="Reset your password"
      image="/images/login.png"
    >
      <ForgetPasswordForm />
      <p className="mt-6 text-center text-sm text-muted">
        Remembered it?{" "}
        <Link href="/login" className="font-semibold text-ink underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthFrame>
  );
}