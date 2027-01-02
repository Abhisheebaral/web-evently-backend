"use client";

// Needed by class-validator decorators, so it is imported first.
import "reflect-metadata";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import { FormField } from "./FormField";
import { PasswordField } from "./PasswordField";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    resolver,
    defaultValues: { email: "", password: "", remember: false },
  });

  // Runs only when every validation rule passes.
  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <FormField
        id="email"
        label="Email address"
        placeholder="you@example.com"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <PasswordField
        id="password"
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2 text-muted">
          <input type="checkbox" className="size-4 accent-forest" {...register("remember")} />
          Remember me
        </label>
        <Link href="/forget-password" className="hover:underline">
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        className="h-16 w-full cursor-pointer rounded-md bg-forest font-semibold text-white shadow-lg shadow-forest/10 hover:bg-forest-dark"
      >
        Log in &nbsp; →
      </button>
    </form>
  );
}