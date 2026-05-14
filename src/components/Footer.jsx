import { Linkedin, Twitter, Youtube, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#3b2f6d] text-white px-4 sm:px-6 py-12 sm:py-14 md:py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10">
        {/* LEFT SECTION */}
        <div className="space-y-5 sm:space-y-6 text-center sm:text-left">
          {/* Logo */}
          <div className="flex items-center justify-center sm:justify-start gap-2 text-lg sm:text-xl font-semibold">
            <span className="text-red-400 text-xl sm:text-2xl">✦</span>
            PostVisitAI
          </div>

          {/* Social */}
          <div className="flex justify-center sm:justify-start gap-4 text-gray-300">
            <Linkedin size={18} />
            <Twitter size={18} />
            <Youtube size={18} />
            <Facebook size={18} />
          </div>

          {/* Backed by */}
          {/* <div>
            <p className="text-xs sm:text-sm text-gray-300 mb-2">Backed by</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 items-center">
              <img src="/logos/ycombinator.png" className="h-5 sm:h-6" />
              <img src="/logos/capitalx.png" className="h-5 sm:h-6" />
              <img src="/logos/foundersx.png" className="h-5 sm:h-6" />
              <img src="/logos/aglae.png" className="h-5 sm:h-6" />
            </div>
          </div> */}

          {/* Security */}
          <div>
            <p className="text-xs sm:text-sm text-gray-300 mb-2">
              Scale with security
            </p>
            <div className="flex justify-center sm:justify-start gap-3 sm:gap-4">
              <img src="/logos/hipaa.svg" className="h-10 sm:h-12" />
              <img src="/logos/soc2.svg" className="h-10 sm:h-12" />
            </div>
          </div>
        </div>

        {/* COLUMN 1 */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
            Voice AI Agents
          </h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">
              Patient Registration
            </li>
            <li className="hover:text-white cursor-pointer">
              Scheduling & Refills
            </li>
            <li className="hover:text-white cursor-pointer">
              Patient Education
            </li>
            <li className="hover:text-white cursor-pointer">
              Pre-Visit Intake
            </li>
          </ul>
        </div>

        {/* COLUMN 2 */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
            Feature
          </h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">
              Inbound & Outbound Calls
            </li>
            <li className="hover:text-white cursor-pointer">EMR Agent</li>
            <li className="text-red-400">Chart Documentation</li>
          </ul>
        </div>

        {/* COLUMN 3 */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
            Resource
          </h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Integrations</li>
            <li className="hover:text-white cursor-pointer">Blogs</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* COLUMN 4 */}
        <div className="text-center sm:text-left">
          <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
            Contact Info
          </h4>

          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            <strong>Address:</strong>
            <br />
            33 Irving Place, Office 9007 <br />
            New York, NY 10003
          </p>

          <p className="mt-3 sm:mt-4 text-gray-300 text-xs sm:text-sm">
            <strong>Contact:</strong>
            <br />
            founders@PostVisitAI.ai
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-10 sm:mt-12 md:mt-16 flex flex-col md:flex-row justify-between items-center text-gray-300 text-xs sm:text-sm gap-3 sm:gap-4 text-center md:text-left">
        <p>© 2026 PostVisitAI AI. All rights reserved.</p>

        <div className="flex gap-4 sm:gap-6">
          <span className="hover:underline cursor-pointer">Privacy Policy</span>
          <span className="hover:underline cursor-pointer">
            Terms and Conditions
          </span>
        </div>
      </div>
    </footer>
  );
}
