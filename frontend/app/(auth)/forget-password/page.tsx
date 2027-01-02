import type { Metadata } from "next";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Forgot password | Evently" };

export default function ForgetPasswordPage() {
  return (
    <AuthFrame
      eyebrow="Your next chapter awaits"
      title="A fresh start."
      subtitle="Let's help you find your way back."
      image="/images/couple.jpg"
    >
      <ForgetPasswordForm />
      <p className="mt-8 text-center text-sm">
        <Link href="/login" className="border-b border-muted/40 pb-1 font-semibold text-ink">
          Back to log in →
        </Link>
      </p>
    </AuthFrame>
  );
}