"use client";
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-xl font-semibold mb-2">NovaAgency</h3>
          <p className="text-gray-400 text-sm">
            Crafting beautiful digital products & growth strategies.
          </p>
        </div>

        <div>
          <h4 className="text-white font-medium mb-2">Services</h4>
          <ul className="text-sm text-gray-400 space-y-1">
            <li>Web Design</li>
            <li>SEO & Marketing</li>
            <li>App Development</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-2">Contact</h4>
          <p className="text-sm text-gray-400">hello@novaagency.com</p>
          <p className="text-sm text-gray-400 mt-2">© {new Date().getFullYear()} NovaAgency</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
