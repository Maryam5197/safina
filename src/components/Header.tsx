"use client";
import React from "react";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="fixed w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          NovaAgency
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-gray-700">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/services" className="hover:text-blue-600 transition">Services</Link>
          <Link href="/about" className="hover:text-blue-600 transition">About</Link>
          <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
          <Link
            href="/contact"
            className="ml-4 inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm shadow"
          >
            Let's Talk
          </Link>
        </nav>

        {/* Mobile menu placeholder */}
        <div className="md:hidden text-gray-700"> {/* You can add a hamburger here later */} </div>
      </div>
    </header>
  );
};

export default Header;
