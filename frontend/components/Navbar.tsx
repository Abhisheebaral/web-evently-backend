import Link from "next/link";

// "#" means the page is not built yet.
const links = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "#" },
  { label: "Ideas", href: "#" },
  { label: "Reviews", href: "#" },
];

export function Navbar() {
  return (
    <header className="bg-forest text-white">
      <nav className="flex h-18 items-center justify-between px-6 lg:px-10">
        <Link href="/" className="font-serif text-3xl font-semibold">
          Evently<span className="text-gold"></span>
        </Link>

        {/* Centre links are hidden on small screens. */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 gap-8 text-sm text-white/80 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="hover:text-gold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/login" className="hover:text-gold">
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-cream px-5 py-2.5 text-forest hover:bg-white"
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}