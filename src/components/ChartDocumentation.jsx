export default function ChartDocumentation() {
  return (
    <section className="w-full bg-[#3b2f6d] py-12 sm:py-14 md:py-16 px-4 sm:px-6">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div className="text-white text-center md:text-left">
          
          {/* Label */}
          <p className="text-orange-400 tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">
            PRACTICE OPTIMIZED
          </p>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-4 sm:mb-6">
            Chart Documentation
          </h2>

          {/* Points */}
          <ul className="space-y-3 sm:space-y-4 text-gray-200 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
            <li>
              • Translates all information gathered in patient calls directly into the patient chart
            </li>
            <li>
              • Queues refills & reads chart notes to appropriately answer questions
            </li>
            <li>
              • Gathers & documents patient questionnaires
            </li>
          </ul>

          {/* Button */}
          <button className="bg-[#ff6b5a] px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-white text-sm sm:text-base font-medium hover:bg-[#ff5a47] transition">
            Learn more
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end relative">
          
          {/* Glow */}
          <div className="absolute w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-purple-400 blur-3xl opacity-20"></div>

          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
            <img
              src="/images/chart.png"
              alt="Chart Documentation"
              className="relative w-full h-auto rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl hover:-translate-y-2 transition duration-300"
            />
          </div>

        </div>

      </div>
    </section>
  );
}