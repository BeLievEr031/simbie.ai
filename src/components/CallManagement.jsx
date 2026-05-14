export default function CallManagement() {
  return (
    <section className="w-full bg-[#3b2f6d] mt-12 sm:mt-16 md:mt-20 py-14 sm:py-16 md:py-20 px-4 sm:px-6 rounded-t-[30px] md:rounded-t-[40px]">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div className="text-white text-center md:text-left">
          
          {/* Label */}
          <p className="text-orange-400 tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">
            SMART CALL MANAGEMENT
          </p>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold leading-tight mb-4 sm:mb-6">
            Inbound & Outbound <br className="hidden md:block" /> Calls
          </h2>

          {/* Points */}
          <ul className="space-y-3 sm:space-y-4 text-gray-200 text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
            <li>• Registers & schedules patients</li>
            <li>• Collects pre-visit HPI & fills late cancellations</li>
            <li>• Reiterates patient education discussed in visit</li>
          </ul>

          {/* Button */}
          <button className="bg-[#ff6b5a] px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg text-white text-sm sm:text-base font-medium hover:bg-[#ff5a47] transition">
            Learn more
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
            <img
              src="/images/dashboard2.png"
              alt="Dashboard"
              className="w-full h-auto rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl"
            />
          </div>

        </div>

      </div>
    </section>
  );
}