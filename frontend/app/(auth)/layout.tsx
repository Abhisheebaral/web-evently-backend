import { Navbar } from "@/components/Navbar";

// Shared layout for the account pages. The navbar appears on all of them.
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh bg-cream">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}