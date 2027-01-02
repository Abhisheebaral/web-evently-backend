import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, MinLength } from "class-validator";

// The rules for the login form. The message is shown under the field.
export class LoginDto {
  @IsEmail({}, { message: "Please enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @MinLength(6, { message: "Password must be at least 6 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  @IsOptional()
  @IsBoolean()
  remember?: boolean;
}