"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const cls = (href) =>
    pathname === href ? "navigation-link active" : "navigation-link";

  return (
    <nav className="navigation" aria-label="Navigation principale">
      <Link href="/" className={cls("/")}>
        Accueil
      </Link>
      <Link href="/jeux" className={cls("/jeux")}>
        Jeux
      </Link>
      <Link href="/contact" className={cls("/contact")}>
        Contact
      </Link>
    </nav>
  );
}
