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
    defaultValues: { email: "", password: "" },
  });

  // Runs only when every validation rule passes.
  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-lg shadow-forest/10 sm:p-8"
    >
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <PasswordField
        id="password"
        label="Password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <div className="text-right">
        <Link href="/forget-password" className="text-sm text-rust hover:underline">
          Forgot password?
        </Link>
      </div>

      <button
        type="submit"
        className="h-13 w-full cursor-pointer rounded-full bg-forest-dark font-medium text-white shadow-md hover:bg-forest"
      >
        Log in
      </button>
    </form>
  );
}