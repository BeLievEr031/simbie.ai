export default function Problems() {
  const data = [
    {
      img: "/images/img1.png",
      title: "High turnover & training costs",
      desc: "Constantly hiring and training new staff drains time and resources, leaving practices stretched thin.",
    },
    {
      img: "/images/img2.png",
      title: "Human errors & inefficiencies",
      desc: "Manual processes lead to mistakes, delays, and frustrated patients—costing practices time, money, and quality of patient care.",
    },
    {
      img: "/images/img3.png",
      title: "Physician & staff burnout",
      desc: "Overworked staff and doctors are burning out, impacting morale and patient satisfaction.",
    },
  ];

  return (
    <section className="w-full py-14 sm:py-16 md:py-20 px-4 sm:px-6 bg-white">
      
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] max-w-4xl mx-auto leading-tight">
        Administrative overload is draining healthcare practices
      </h2>

      {/* Cards */}
      <div className="mt-10 sm:mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-[#f6f4f2] rounded-2xl p-5 sm:p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300 flex flex-col h-full"
          >
            
            {/* Image */}
            <div className="flex justify-center mb-5">
              <img
                src={item.img}
                alt={item.title}
                className="h-36 sm:h-40 md:h-44 object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-semibold text-[#0f172a] mb-2 sm:mb-3">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed flex-grow">
              {item.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}