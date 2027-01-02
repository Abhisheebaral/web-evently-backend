import Link from "next/link";


const links = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "#" },
  { label: "Ideas", href: "#" },
  { label: "Reviews", href: "#" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-forest text-white">
      <nav className="relative flex h-18 items-center px-6 lg:px-14">
        <Link href="/" className="font-serif text-3xl font-bold">
          Evently<span className="text-gold">.</span>
        </Link>

        {/* Centre links are hidden on small screens. */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 gap-12 text-sm font-semibold text-white/80 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}