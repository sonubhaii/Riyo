"use client";

import Link from "next/link";
import {
  Github,
  Instagram,
  Mail,
  Linkedin,
  Heart,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-white/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 py-12">

        {/* ===== TOP GRID ===== */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* BRAND */}
          <div>
            <h3 className="text-2xl font-extrabold">
              Ri<span className="text-indigo-600">yo</span>
            </h3>

            <p className="text-gray-500 text-sm mt-3 max-w-sm">
              Building AI powered products, modern websites  
              and creative digital experiences like  
              <span className="font-semibold"> OnJiffy & MinLinker</span>.
            </p>

            {/* Social */}
            <div className="flex gap-4 mt-5 text-gray-600">
              <a
                href="https://instagram.com/"
                target="_blank"
                className="hover:text-indigo-600 transition"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                className="hover:text-indigo-600 transition"
              >
                <Github size={20} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                className="hover:text-indigo-600 transition"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="mailto:your@gmail.com"
                className="hover:text-indigo-600 transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>

            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-indigo-600">
                Home
              </Link>

              <Link href="/about" className="hover:text-indigo-600">
                About
              </Link>

              <Link href="/projects" className="hover:text-indigo-600">
                Projects
              </Link>

              <Link href="/contact" className="hover:text-indigo-600">
                Contact
              </Link>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>

            <div className="text-sm text-gray-600 space-y-2">
              <p>📍 Didwana, rajasthan India </p>
              <p>📧 omo604341@gmail.com</p>
              <p>📱 +91 7737793060</p>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              Available for freelance & collaboration
            </p>
          </div>
        </div>

        {/* ===== BOTTOM ===== */}
        <div className="mt-10 pt-6 border-t text-center text-sm text-gray-500 flex items-center justify-center gap-2">
          Made with <Heart size={14} className="text-red-500" /> by Riyo © {new Date().getFullYear()}
        </div>

      </div>
    </footer>
  );
}
