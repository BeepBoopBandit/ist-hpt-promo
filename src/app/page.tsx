"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#990000] via-[#B00000] to-[#7A0000] text-white">
        <div className="mx-auto max-w-6xl px-6 pt-24">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 text-center">
            Instructional Systems Technology & Human Performance Technology
          </h1>
          <p className="text-xl md:text-2xl text-center opacity-90 max-w-4xl mx-auto">
            A Personal Exploration of Two Fields that Transform How People Learn
            and Perform
          </p>
          <p className="text-center mt-12 text-lg">
            Atticus C. Lee • Fall 2025
          </p>
          <div className="flex justify-center mt-12">
            <Link
              href="/meaning"
              className={`px-8 py-4 bg-white text-[#990000] font-bold text-lg rounded-lg shadow-lg hover:bg-gray-100 hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Start Here
            </Link>
          </div>
        </div>
      </div>

      <section className="py-20 px-6 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Learn about Instructional Systems Technology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/meaning"
              className="block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-[#990000]/20 hover:border-[#990000]/40 group"
            >
              <h3 className="text-2xl font-bold text-[#990000] mb-3 group-hover:text-[#B00000] transition">
                What They Mean to Me
              </h3>
              <p className="text-gray-600">
                Discover my personal connection and understanding of IST and HPT
              </p>
            </Link>

            <Link
              href="/origins"
              className="block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-[#990000]/20 hover:border-[#990000]/40 group"
            >
              <h3 className="text-2xl font-bold text-[#990000] mb-3 group-hover:text-[#B00000] transition">
                Origins & Big Ideas
              </h3>
              <p className="text-gray-600">
                Explore the historical foundations and key concepts of these
                fields
              </p>
            </Link>

            <Link
              href="/people"
              className="block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-[#990000]/20 hover:border-[#990000]/40 group"
            >
              <h3 className="text-2xl font-bold text-[#990000] mb-3 group-hover:text-[#B00000] transition">
                Influential Thinkers
              </h3>
              <p className="text-gray-600">
                Learn about the key figures who shaped IST and HPT
              </p>
            </Link>

            <Link
              href="/implementation"
              className="block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-[#990000]/20 hover:border-[#990000]/40 group"
            >
              <h3 className="text-2xl font-bold text-[#990000] mb-3 group-hover:text-[#B00000] transition">
                Implementation in My Organization
              </h3>
              <p className="text-gray-600">
                See how these principles are applied in real-world contexts
              </p>
            </Link>

            <Link
              href="/writings"
              className="block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-[#990000]/20 hover:border-[#990000]/40 group"
            >
              <h3 className="text-2xl font-bold text-[#990000] mb-3 group-hover:text-[#B00000] transition">
                My Writings
              </h3>
              <p className="text-gray-600">
                Explore my reflections and insights on Instructional Systems
                Technology
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
