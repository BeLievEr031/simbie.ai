import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Headlines() {
  const articles = [
    {
      title:
        "PostVisitAI AI’s 24/7 voice agents enable fully automated digital front doors for GI Partners of Illinois...",
      subtitle:
        "Reimagining the patient experience through ai-driven infrastructure",
      logo: "/logos/logo-asc.webp",
    },
    {
      title:
        "AI transforming healthcare communication and patient engagement systems...",
      subtitle: "Improving efficiency with intelligent automation tools",
      logo: "/logos/logo-asc.webp",
    },
  ];

  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prev) => (prev === 0 ? articles.length - 1 : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev === articles.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-[#f8fafc] py-14 sm:py-16 md:py-20 px-4 sm:px-6">
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] mb-10 sm:mb-12 md:mb-16">
        Making headlines
      </h2>

      {/* Card */}
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-md transition duration-300">
        {/* Logo */}
        <img
          src={articles[index].logo}
          alt="logo"
          className="h-6 sm:h-8 mb-4 sm:mb-6"
        />

        {/* Subtitle */}
        <p className="text-gray-500 text-xs sm:text-sm md:text-base mb-3 sm:mb-4">
          {articles[index].subtitle}
        </p>

        {/* Title */}
        <h3 className="text-lg sm:text-2xl md:text-3xl font-semibold text-[#0f172a] mb-4 sm:mb-6 leading-snug">
          {articles[index].title}
        </h3>

        {/* Link */}
        <button className="text-red-500 text-sm sm:text-base font-medium hover:underline">
          View article →
        </button>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 md:mt-10">
        <button
          onClick={prev}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center hover:bg-gray-100 hover:scale-105 transition"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={next}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center hover:bg-gray-100 hover:scale-105 transition"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
