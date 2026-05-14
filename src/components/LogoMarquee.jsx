export default function LogoMarquee() {
  const logos = [
    "Stanford",
    "Yale University",
    "University of Chicago",
    "Columbia University",
    "Princeton University",
  ];

  return (
    <section className="w-full py-10 sm:py-12 bg-white overflow-hidden">
      {/* Title */}
      {/* <h2 className="text-center text-sm sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 px-4">
        Built by researchers and physicians from
      </h2> */}

      {/* Marquee Wrapper */}
      <div className="relative w-full overflow-hidden">
        {/* Fade Left */}
        <div className="absolute left-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"></div>

        {/* Fade Right */}
        <div className="absolute right-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"></div>

        {/* Marquee Track */}
        <div className="flex w-max animate-marquee gap-10 sm:gap-16 whitespace-nowrap">
          {/* Duplicate for infinite loop */}
          {/* {[...logos, ...logos].map((logo, index) => (
            <span
              key={index}
              className="text-lg sm:text-2xl md:text-3xl text-gray-500 font-medium"
            >
              {logo}
            </span>
          ))} */}
        </div>
      </div>
    </section>
  );
}
