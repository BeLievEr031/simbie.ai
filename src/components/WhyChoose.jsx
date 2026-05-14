export default function WhyChoose() {
  const cards = [
    {
      title: "Always-on patient access",
      desc: "24/7 coverage, 0 missed calls",
      bg: "bg-gradient-to-br from-[#1e2a78] to-[#0f1a4f]",
      text: "text-blue-200",
      img: "/images/why1.png",
    },
    {
      title: "Never miss a patient",
      desc: "100s of simultaneous phone calls, 0 second hold time",
      bg: "bg-gradient-to-br from-[#3b2f6d] to-[#2a1f4d]",
      text: "text-purple-200",
      img: "/images/why2.png",
    },
    {
      title: "Slash staff costs",
      desc: "60% cost savings on administrative staff",
      bg: "bg-gradient-to-br from-[#243b3b] to-[#1a2a2a]",
      text: "text-green-200",
      img: "/images/why3.webp",
    },
  ];

  return (
    <section className="w-full bg-[#f8fafc] py-14 sm:py-16 md:py-20 px-4 sm:px-6">
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] mb-10 sm:mb-12 md:mb-16">
        Why customers choose PostVisitAI AI
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`relative rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 min-h-[260px] sm:min-h-[300px] md:min-h-[350px] flex flex-col justify-between overflow-hidden ${card.bg} hover:-translate-y-1 hover:shadow-xl transition duration-300`}
          >
            {/* Text */}
            <div className="z-10">
              <h3
                className={`text-lg sm:text-xl font-semibold mb-2 ${card.text}`}
              >
                {card.title}
              </h3>
              <p className={`${card.text} opacity-80 text-sm sm:text-base`}>
                {card.desc}
              </p>
            </div>

            {/* Background Image */}
            <img
              src={card.img}
              alt=""
              className="absolute bottom-0 right-0 w-[80%] sm:w-full opacity-10 sm:opacity-20 object-contain pointer-events-none"
            />

            {/* Optional overlay for readability */}
            <div className="absolute inset-0 bg-black/10 rounded-xl sm:rounded-2xl"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
