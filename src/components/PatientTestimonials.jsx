import { Star } from "lucide-react";

export default function PatientTestimonials() {
  const testimonials = [
    {
      text: "Perfect as always! Excellent experience and invaluable knowledge—thank you for your help.",
      name: "Margaret T.",
      role: "Refills",
      initials: "MT",
      color: "bg-teal-400",
    },
    {
      text: "Ten out of ten! Quick response, no waiting, no voicemail.",
      name: "James L.",
      role: "Patient Intake",
      initials: "JL",
      color: "bg-gray-500",
    },
    {
      text: "Phenomenal. It is unbelievable groundbreaking.",
      name: "Dorothy K.",
      role: "General Inquiry",
      initials: "DK",
      color: "bg-purple-600",
    },
  ];

  return (
    <section className="w-full bg-[#f8fafc] py-14 sm:py-16 md:py-20 px-4 sm:px-6">
      
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] mb-10 sm:mb-12 md:mb-16">
        Patient testimonials
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col h-full"
          >
            
            {/* Stars */}
            <div className="flex gap-1 text-gray-400 mb-3 sm:mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="sm:w-4 sm:h-4" fill="currentColor" />
              ))}
            </div>

            {/* Text */}
            <p className="text-gray-700 text-sm sm:text-base mb-5 sm:mb-6 leading-relaxed flex-grow">
              “{item.text}”
            </p>

            {/* User */}
            <div className="flex items-center gap-3 sm:gap-4 mt-auto">
              
              {/* Avatar */}
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white text-sm sm:text-base font-semibold ${item.color}`}
              >
                {item.initials}
              </div>

              {/* Info */}
              <div>
                <h4 className="text-sm sm:text-base font-semibold text-[#0f172a]">
                  {item.name}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500">
                  {item.role}
                </p>
              </div>

            </div>

          </div>
        ))}

      </div>
    </section>
  );
}