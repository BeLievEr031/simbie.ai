export default function Testimonials() {
  return (
    <section className="w-full bg-[#f8fafc] py-14 sm:py-16 md:py-20 px-4 sm:px-6">
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] mb-10 sm:mb-12 md:mb-16">
        Customer testimonials
      </h2>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* LEFT TEXT */}
        <div className="relative text-center md:text-left px-2 sm:px-4">
          {/* Top Quote */}
          <span className="text-4xl sm:text-5xl md:text-6xl text-gray-200 absolute -top-4 sm:-top-6 left-2 md:left-0">
            “
          </span>

          {/* Text */}
          <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed">
            PostVisitAI AI has been a game-changer for our practice. We never
            miss a call, are there for our patients 24/7 without any wait times,
            and my staff can finally focus on the patients walking in the door.
            My staff and patients alike are singing PostVisitAI’s praises.
          </p>

          {/* Bottom Quote */}
          <span className="text-4xl sm:text-5xl md:text-6xl text-gray-200 absolute -bottom-6 sm:-bottom-10 right-4 md:right-10">
            ”
          </span>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col items-center md:items-end">
          {/* Image */}
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md">
            <img
              src="/images/doctor.webp"
              alt="Doctor"
              className="w-full h-auto rounded-xl sm:rounded-2xl bg-blue-100"
            />
          </div>

          {/* Name + Info */}
          <div className="mt-4 sm:mt-6 text-center md:text-right">
            <h3 className="text-base sm:text-lg font-semibold text-[#0f172a]">
              Dr. Marwaha
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm">
              Internal Medicine
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
