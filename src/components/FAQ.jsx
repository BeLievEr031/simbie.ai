import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [active, setActive] = useState(0);

  const faqs = [
    {
      q: "How does PostVisitAI AI work?",
      a: "PostVisitAI AI Agents integrate with your existing systems and are customized to your specific practice needs and workflows.",
    },
    {
      q: "Can PostVisitAI make outbound calls?",
      a: "Yes, PostVisitAI AI can handle both inbound and outbound calls efficiently.",
    },
    {
      q: "Is PostVisitAI AI secure and HIPAA-compliant?",
      a: "Yes, PostVisitAI follows strict security standards and is HIPAA-compliant.",
    },
    {
      q: "How does PostVisitAI AI reduce costs?",
      a: "By automating manual tasks, reducing staff workload, and improving efficiency.",
    },
  ];

  return (
    <section className="w-full bg-[#f8fafc] py-14 sm:py-16 md:py-20 px-4 sm:px-6">
      {/* Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] mb-10 sm:mb-12 md:mb-16 leading-tight">
        Everything you need to know about <br className="hidden md:block" />
        PostVisitAI AI
      </h2>

      {/* Accordion */}
      <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`rounded-lg sm:rounded-xl p-4 sm:p-5 transition duration-300 ${
              active === index
                ? "bg-white shadow-md sm:shadow-lg"
                : "bg-white border border-gray-200"
            }`}
          >
            {/* Question */}
            <div
              onClick={() => setActive(active === index ? null : index)}
              className="flex justify-between items-center gap-4 cursor-pointer"
            >
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-[#0f172a]">
                {item.q}
              </h3>

              {active === index ? (
                <Minus className="text-red-500 shrink-0" size={18} />
              ) : (
                <Plus className="text-gray-600 shrink-0" size={18} />
              )}
            </div>

            {/* Answer */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                active === index ? "max-h-40 mt-3 sm:mt-4" : "max-h-0"
              }`}
            >
              <p className="text-gray-600 text-sm sm:text-base">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
