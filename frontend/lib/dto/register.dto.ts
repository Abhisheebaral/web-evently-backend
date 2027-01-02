import {
  IsEmail,
  IsNotEmpty,
  Matches,
  MinLength,
  registerDecorator,
} from "class-validator";

// Our own rule: this field must be the same as the password field.
function SameAsPassword(message: string) {
  return (target: object, propertyName: string) =>
    registerDecorator({
      name: "sameAsPassword",
      target: target.constructor,
      propertyName,
      options: { message },
      validator: {
        validate: (value, args) =>
          value === (args?.object as RegisterDto).password,
      },
    });
}

export class RegisterDto {
  @IsNotEmpty({ message: "Full name is required" })
  name!: string;

  @IsEmail({}, { message: "Please enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @Matches(/^\d{10}$/, { message: "Enter a 10-digit phone number" })
  @IsNotEmpty({ message: "Phone number is required" })
  phone!: string;

  @Matches(/\d/, { message: "Password must include a number" })
  @MinLength(6, { message: "Password must be at least 6 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  @SameAsPassword("Passwords do not match")
  @IsNotEmpty({ message: "Please confirm your password" })
  confirmPassword!: string;
}