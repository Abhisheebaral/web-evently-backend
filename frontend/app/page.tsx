import { redirect } from "next/navigation";

// Opening http://localhost:3001 goes straight to the login page.
export default function HomePage() {
  redirect("/login");
}