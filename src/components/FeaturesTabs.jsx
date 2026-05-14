import { useState } from "react";
import { Headphones, CalendarDays, Users, FileText } from "lucide-react";

export default function FeaturesTabs() {
  const [active, setActive] = useState(0);

  const tabs = [
    {
      icon: <Headphones size={20} />,
      label: "Patient Registration",
    },
    {
      icon: <CalendarDays size={20} />,
      label: "Scheduling & Refills",
    },
    {
      icon: <Users size={20} />,
      label: "Patient Education",
    },
    {
      icon: <FileText size={20} />,
      label: "Pre-Visit Intake",
    },
  ];

  return (
    <section className="w-full bg-[#ead3c2] py-14 sm:py-16 md:py-20 px-4 sm:px-6 text-center">
      
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#0f172a] leading-tight max-w-4xl mx-auto">
        Your 24/7 AI staff:
        <br /> smarter, faster, and always on
      </h2>

      {/* Description */}
      <p className="mt-4 sm:mt-6 text-gray-700 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
        Imagine a world where your practice runs smoothly—appointments are
        scheduled, refills are managed, and patients are happy – all without
        adding to your workload.
      </p>

      {/* Tabs Wrapper (scrollable on mobile 🔥) */}
      <div className="mt-10 sm:mt-12 border-b border-gray-300 overflow-x-auto">
        
        <div className="flex justify-start sm:justify-center gap-6 sm:gap-10 md:gap-16 pb-3 min-w-max">
          
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`relative flex items-center gap-2 text-sm sm:text-base md:text-lg font-medium pb-2 whitespace-nowrap transition
              ${
                active === index
                  ? "text-black after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-red-500"
                  : "text-gray-600 hover:text-black after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}

        </div>
      </div>

      {/* Optional Content Section (for future) */}
      <div className="mt-8 sm:mt-10 text-gray-700 text-sm sm:text-base max-w-2xl mx-auto">
        {active === 0 && "Register patients automatically using voice AI."}
        {active === 1 && "Manage appointments and refills seamlessly."}
        {active === 2 && "Educate patients with automated responses."}
        {active === 3 && "Collect patient data before visits efficiently."}
      </div>

    </section>
  );
}