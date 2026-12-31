"use client";

import "reflect-metadata";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import { FormField } from "./FormField";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({
    resolver,
    defaultValues: { email: "" },
  });

  const onSubmit = () => {
    alert("Ready to send to backend");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-lg shadow-forest/10 sm:p-8"
    >
      <p className="text-sm text-muted">
        Enter your email and we will send you a link to reset your password.
      </p>
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <button
        type="submit"
        className="h-13 w-full cursor-pointer rounded-full bg-forest-dark font-medium text-white shadow-md hover:bg-forest"
      >
        Send reset link
      </button>
    </form>
  );
}