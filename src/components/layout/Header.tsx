"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "INICIO", href: "/" },
  { label: "NOSOTROS", href: "/nosotros" },
  { label: "SERVICIOS", href: "/servicios" },
  { label: "HIMNOS", href: "/himnos" },
  { label: "CONTACTO", href: "/contacto" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-fire shadow-lg">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="Logo B-120" width={44} height={44} className="rounded-full" />
          <span className="text-white font-bold text-lg leading-tight hidden sm:block">
            COMPAÑÍA B-120
          </span>
        </Link>

        <nav>
          <ul className="flex gap-1 sm:gap-3">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-2 py-1 sm:px-3 rounded text-sm font-semibold transition-colors ${
                      active
                        ? "bg-white/20 text-white"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
