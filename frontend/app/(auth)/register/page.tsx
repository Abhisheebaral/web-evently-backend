import type { Metadata } from "next";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account | Evently" };

export default function RegisterPage() {
  return (
    <AuthFrame
      eyebrow="Your next chapter awaits"
      title="Your story"
      accent="starts here."
      subtitle="Make room for something wonderful."
      image="/images/register.png"
    >
      <RegisterForm />
      <p className="mt-8 text-center text-sm">
        <Link href="/login" className="border-b border-muted/40 pb-1 font-semibold text-ink">
          Back to log in →
        </Link>
      </p>
    </AuthFrame>
  );
}