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
      <button
        type="submit"
        className="h-16 w-full cursor-pointer rounded-md bg-forest font-semibold text-white shadow-lg shadow-forest/10 hover:bg-forest-dark"
      >
        Send reset link &nbsp; →
      </button>
    </form>
  );
}