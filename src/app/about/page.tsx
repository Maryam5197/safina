import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const AboutPage: React.FC = () => {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-24 text-gray-800">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">About Us</h1>
        <p className="text-lg leading-relaxed mb-6">
          We are a passionate team of designers, developers, and strategists dedicated
          to helping businesses thrive in the digital world. Our mission is to build
          solutions that not only look great but also drive meaningful results.
        </p>
        <p className="text-lg leading-relaxed">
          With years of experience and a customer-first mindset, we’ve worked with
          startups, enterprises, and agencies across industries to deliver innovation
          and measurable success.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
