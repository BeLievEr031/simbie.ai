export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-r from-[#eef2ff] via-[#f5f3ff] to-[#fdeee7] px-4 sm:px-6 pt-28 pb-20 md:pb-32">
      
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold text-[#0f172a] leading-tight">
          Transform your practice with
        </h1>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-[#0f172a] mt-2">
          AI clinical agents
        </h1>

        {/* Description */}
        <p className="mt-5 sm:mt-6 text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Automate all follow up work after visits: From results
          <br className="hidden md:block" />
          to orders, refills and scheduling.
        </p>

        {/* Button */}
        <button className="mt-6 sm:mt-8 px-6 sm:px-8 py-3 rounded-lg bg-[#ff6b5a] text-white text-base sm:text-lg font-medium hover:bg-[#ff5a47] transition">
          See how it works
        </button>

        {/* IMAGE SECTION */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          
          <div className="w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl">
            <img
              src="/images/dashboard.webp"
              alt="Dashboard Preview"
              className="w-full h-full object-cover scale-105 md:scale-110 transition"
            />
          </div>

        </div>

      </div>
    </section>
  );
}