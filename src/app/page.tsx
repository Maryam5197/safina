"use client";
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative h-[72vh] flex items-center">
        <div className="absolute inset-0 bg-[url('/agency-hero.jpg')] bg-cover bg-center filter brightness-75"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
            Empowering Your Business Growth
          </h1>
          <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            We design, develop, and deliver digital products that help brands scale
            and connect with customers.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/services" className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition">
              Our Services
            </Link>
            <Link href="/contact" className="border border-white/30 px-6 py-3 rounded-full text-white hover:bg-white/10 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">What We Offer</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Web Design", body: "Beautiful, accessible interfaces focused on conversions." },
              { title: "Digital Marketing", body: "SEO, paid ads, and content strategy to grow traffic." },
              { title: "Product Development", body: "End-to-end product design, engineering, and launch." }
            ].map((s, i) => (
              <article key={i} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                <div className="text-3xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-gray-600">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to level up your product?</h3>
          <p className="mb-6 text-blue-100 max-w-2xl mx-auto">Work with our team of designers, strategists, and engineers to build something meaningful.</p>
          <Link href="/contact" className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition">Start a Project</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
