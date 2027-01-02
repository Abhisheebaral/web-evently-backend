import type { InputHTMLAttributes } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  // Optional button shown inside the input, on the right.
  action?: React.ReactNode;
};
export function FormField({ id, label, error, action, ...inputProps }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`h-15 w-full rounded-md border border-line bg-white/50 px-5 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20 aria-invalid:border-danger ${action ? "pr-14" : ""}`}
          {...inputProps}
        />
        {action && (
          <div className="absolute inset-y-0 right-2 flex items-center">{action}</div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}