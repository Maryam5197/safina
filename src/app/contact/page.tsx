"use client";
import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks! We received your message.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-24">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-6">Contact Us</h1>
        <p className="text-center text-gray-600 mb-10">Tell us about your project — we'll get back promptly.</p>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="w-full border rounded px-4 py-3 focus:ring-2 focus:ring-blue-500" required />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" className="w-full border rounded px-4 py-3 focus:ring-2 focus:ring-blue-500" required />
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" rows={5} className="w-full border rounded px-4 py-3 focus:ring-2 focus:ring-blue-500" required />
          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-full font-semibold hover:scale-105 transition">Send Message</button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
