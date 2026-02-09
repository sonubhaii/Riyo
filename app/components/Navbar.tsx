"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Projects", link: "/projects" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <header
      className={`
      fixed top-0 w-full z-50
      transition-all duration-300
      ${scrolled ? "bg-white/80 backdrop-blur-md" : "bg-transparent"}
    `}
    >
      <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          Ri<span className="text-indigo-600">yo</span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-7 text-[15px]">
          {links.map((i) => (
            <Link
              key={i.name}
              href={i.link}
              className="relative group"
            >
              {i.name}

              {/* underline effect */}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all"></span>
            </Link>
          ))}

          <Link
            href="/contact"
            className="ml-2 text-indigo-600 font-medium hover:underline"
          >
            Let’s Talk →
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        {/* MOBILE MENU */}
        {open && (
          <div className="absolute top-14 left-0 w-full bg-white md:hidden p-4 flex flex-col gap-3 shadow-lg">
            {links.map((i) => (
              <Link
                key={i.name}
                href={i.link}
                onClick={() => setOpen(false)}
                className="px-2 py-2"
              >
                {i.name}
              </Link>
            ))}

            <Link
              href="/contact"
              className="text-indigo-600 font-semibold"
            >
              Let’s Talk →
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
