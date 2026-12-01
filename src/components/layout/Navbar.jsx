
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Collections", href: "/collections" },
  { name: "About", href: "/about" },
  { name: "Journal", href: "/journal" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-cream">
      {/* Announcement bar */}
      <div className="flex h-9 items-center justify-center bg-blush px-4 text-center text-[9px] tracking-[0.18em] text-cocoa uppercase md:text-[10px]">
        A little elegance, delivered to your doorstep · Complimentary
        shipping on orders over KSh 15,000
      </div>

      {/* Main navbar */}
      <div className="relative mx-auto flex h-[82px] max-w-[1600px] items-center justify-between border-b border-border px-5 md:px-12">
        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-cocoa transition-colors hover:text-terracotta lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[10px] tracking-[0.12em] text-cocoa transition-colors duration-300 hover:text-terracotta uppercase"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Brand logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-[29px] tracking-[0.08em] text-cocoa md:text-[36px]"
        >
          MAISON ÉLAN
        </Link>

        {/* Action icons */}
        <div className="ml-auto flex items-center gap-4 text-cocoa md:gap-6">
          <button
            aria-label="Search"
            className="transition-colors hover:text-terracotta"
          >
            <Search size={19} strokeWidth={1.5} />
          </button>

          <Link
            href="/account"
            aria-label="Account"
            className="hidden transition-colors hover:text-terracotta sm:block"
          >
            <UserRound size={19} strokeWidth={1.5} />
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping bag"
            className="transition-colors hover:text-terracotta"
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="absolute left-0 top-full flex w-full flex-col border-b border-border bg-cream px-6 py-5 shadow-lg lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-border py-4 text-[11px] tracking-[0.15em] text-cocoa transition-colors hover:text-terracotta uppercase"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/account"
            onClick={() => setMenuOpen(false)}
            className="py-4 text-[11px] tracking-[0.15em] text-cocoa uppercase"
          >
            My Account
          </Link>
        </nav>
      )}
    </header>
  );
}
