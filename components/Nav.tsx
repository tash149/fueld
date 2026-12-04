"use client";

import { useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "#products", label: "Products" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#why-trust-us", label: "Why trust us" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="on-dark sticky top-0 z-50 border-b-[3px] border-navy bg-cobalt">
      <nav aria-label="Main" className="wrap flex h-[4.25rem] items-center justify-between gap-3">
        <a href="#top" aria-label="Yumzo, back to top" className="shrink-0 rounded-[6px]">
          <Logo size="sm" sealClassName="hidden lg:inline-flex" />
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="label-caps rounded-[4px] text-xs text-white underline-offset-[6px] hover:text-butter hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#waitlist" className="btn btn-butter btn-sm">
            Join<span className="sr-only sm:not-sr-only">&nbsp;the waitlist</span>
          </a>
          <button
            type="button"
            className="btn btn-cream btn-sm px-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
              {open ? (
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              ) : (
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t-[3px] border-navy bg-cobalt md:hidden">
          <ul className="wrap flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="label-caps block py-3 text-sm text-white hover:text-butter"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
