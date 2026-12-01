"use client";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";

const columns = [
  {
    title: "Explore",
    links: [
      ["All Products", "/shop"],
      ["New Arrivals", "/shop"],
      ["Collections", "/collections"],
      ["Best Sellers", "/shop"],
    ],
  },
  {
    title: "Customer Care",
    links: [
      ["Our Story", "/about"],
      ["Contact Us", "/contact"],
      ["Shipping & Delivery", "/shipping"],
      ["FAQs", "/faq"],
    ],
  },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none"
      stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#F5E7E3] text-[#49342F]">
      <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 md:px-12 md:py-16">

        <div className="grid gap-8 border-b border-[#49342F]/15 pb-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#C98576]">
              A little note from us
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Stay in the <span className="italic text-[#C98576]">know.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#89766D]">
              Discover new collections, exclusive edits and inspiration from
              MAISON ÉLAN.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}
            className="flex min-w-0 items-center gap-3 border-b border-[#49342F]/40 pb-3">
            <input type="email" required placeholder="Your email address"
              aria-label="Your email address"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#89766D]" />
            <button className="flex shrink-0 items-center gap-2 text-[10px] uppercase tracking-widest hover:text-[#C98576]">
              Subscribe <ArrowUpRight size={15} />
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-[0.12em] sm:text-3xl">
              MAISON ÉLAN
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#89766D]">
              Contemporary African elegance, thoughtfully curated for the
              woman who wears her story with confidence.
            </p>
            <div className="mt-6 flex items-center gap-5">
              <a href="https://instagram.com" target="_blank" rel="noreferrer"
                aria-label="Instagram" className="transition hover:text-[#C98576]">
                <InstagramIcon />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer"
                aria-label="Facebook" className="transition hover:text-[#C98576]">
                <FacebookIcon />
              </a>
              <a href="mailto:hello@maisonelan.com" aria-label="Email"
                className="transition hover:text-[#C98576]">
                <Mail size={19} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#C98576]">
                {column.title}
              </h3>
              <ul className="space-y-4">
                {column.links.map(([name, href]) => (
                  <li key={name}>
                    <Link href={href}
                      className="text-sm text-[#89766D] transition hover:text-[#49342F]">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-5 text-[10px] uppercase tracking-[0.2em] text-[#C98576]">
              Get in touch
            </h3>
            <p className="text-sm text-[#89766D]">We'd love to hear from you.</p>
            <a href="mailto:hello@maisonelan.com"
              className="mt-4 inline-block break-all border-b border-[#C98576] pb-2 text-sm hover:text-[#C98576]">
              hello@maisonelan.com
            </a>
            <p className="mt-5 text-xs uppercase tracking-widest text-[#89766D]">
              Nairobi, Kenya
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#49342F]/15 pt-6 text-xs text-[#89766D] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MAISON ÉLAN. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-[#49342F]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#49342F]">Terms</Link>
          </div>
          <p className="uppercase tracking-widest">Made with elegance in Kenya</p>
        </div>
      </div>
    </footer>
  );
}
