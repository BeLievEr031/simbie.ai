export default function Integrations() {
  const logos = [
    "/logos/gGastro.svg",
    "/logos/availity.svg",
    "/logos/zocodo.svg",
    "/logos/logo-point-click-care.svg",
    "/logos/logo-cvs-pharmacy.svg",
    "/logos/logo-elation.svg",
    "/logos/logo-ambula.svg",
    "/logos/logo-nextech.png",
  ];

  return (
    <section className="w-full bg-white py-20 px-6">
      {/* Top Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 mb-12">
        <div>
          <p className="text-red-400 text-sm tracking-widest mb-3">
            INTEGRATIONS
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-[#0f172a]">
            Seamlessly integrates into your existing workflows
          </h2>
        </div>

        <div className="text-gray-600 text-lg">
          Connect PostVisitAI AI with your existing systems to automate
          error-prone, manual tasks— freeing up your staff to focus on what
          matters most: patient care.
          <p className="mt-4 text-red-500 font-medium cursor-pointer">
            See all integrations →
          </p>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="max-w-6xl mx-auto overflow-hidden relative">
        {/* Fade left */}
        <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10"></div>

        {/* Fade right */}
        <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="flex gap-10 animate-marquee whitespace-nowrap">
          {/* {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="w-20 h-10 bg-gray-100 rounded-xl flex items-center justify-center"
            >
              <img src={logo} alt="logo" className="h-10 object-contain" />
            </div>
          ))} */}
        </div>
      </div>
    </section>
  );
}
