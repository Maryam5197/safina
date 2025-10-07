"use client";
import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const ServicesPage: React.FC = () => {
  const services = [
    { id: 1, title: "UX & UI Design", desc: "Design systems, prototypes and pixel-perfect UIs." },
    { id: 2, title: "Web Development", desc: "Fast, accessible React & Next.js applications." },
    { id: 3, title: "Growth & Marketing", desc: "Performance marketing, SEO, and analytics." },
    { id: 4, title: "Mobile Apps", desc: "Native & cross-platform mobile development." },
    { id: 5, title: "Brand Strategy", desc: "Positioning, messaging and creative direction." },
    { id: 6, title: "Data & AI", desc: "Analytics, recommendation systems and ML pipelines." },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Our Services</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map(s => (
            <div key={s.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
              <div className="mt-6">
                <a href="/contact" className="text-blue-600 font-medium hover:underline">Talk to us →</a>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
