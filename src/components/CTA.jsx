export default function CTA() {
  return (
    <section className="w-full bg-[#ead3c2] py-16 sm:py-20 md:py-24 px-4 sm:px-6 text-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gray-300"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-gray-300"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gray-300"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-3xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] mb-4 sm:mb-6 leading-tight">
          Ready to transform your practice?
        </h2>

        {/* Description */}
        <p className="text-gray-700 text-sm sm:text-base md:text-xl mb-6 sm:mb-8 md:mb-10 leading-relaxed">
          See how PostVisitAI AI can reduce costs, streamline workflows, and
          improve patient care—all while giving your staff the support they
          need.
        </p>

        {/* Button */}
        <button className="bg-[#ff6b5a] px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-white text-sm sm:text-base font-medium hover:bg-[#ff5a47] hover:scale-105 transition duration-300">
          See how it works
        </button>
      </div>
    </section>
  );
}
