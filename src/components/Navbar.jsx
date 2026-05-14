import { useState } from "react";
import {
  ChevronDown,
  Headphones,
  CalendarDays,
  FileText,
  PhoneCall,
  Network,
  Activity,
  Users,
  Workflow,
  Newspaper,
  Briefcase,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="flex items-center justify-between px-6 md:px-12 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold">PostVisitAI</h1>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8 relative">
          {/* Voice AI */}
          <NavItem
            label="Voice AI Agent"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            name="ai"
          >
            <DropdownItem
              icon={<Headphones size={18} />}
              text="Patient Registration"
            />
            <DropdownItem
              icon={<CalendarDays size={18} />}
              text="Scheduling & Refills"
            />
            <DropdownItem icon={<Users size={18} />} text="Patient Education" />
            <DropdownItem
              icon={<FileText size={18} />}
              text="Pre-Visit Intake"
            />
          </NavItem>

          {/* Features */}
          <NavItem
            label="Features"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            name="features"
          >
            <DropdownItem
              icon={<PhoneCall size={18} />}
              text="Inbound & Outbound Calls"
            />
            <DropdownItem icon={<Network size={18} />} text="EMR Agent" />
            <DropdownItem
              icon={<Activity size={18} />}
              text="Chart Documentation"
            />
          </NavItem>

          {/* Resources */}
          <NavItem
            label="Resources"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            name="resources"
          >
            <DropdownItem icon={<Users size={18} />} text="About" />
            <DropdownItem icon={<Workflow size={18} />} text="Integrations" />
            <DropdownItem icon={<Newspaper size={18} />} text="Blogs" />
            <DropdownItem icon={<Briefcase size={18} />} text="Contact" />
          </NavItem>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100">
            Contact
          </button>
          <button className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600">
            See how it works
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-4 space-y-4">
          <MobileItem title="Voice AI Agent" />
          <MobileItem title="Features" />
          <MobileItem title="Resources" />

          <button className="w-full py-2 border rounded-lg">Contact</button>
          <button className="w-full py-2 bg-red-500 text-white rounded-lg">
            See how it works
          </button>
        </div>
      )}
    </nav>
  );
}

/* Desktop Nav Item */
function NavItem({ label, children, activeMenu, setActiveMenu, name }) {
  return (
    <div
      onMouseEnter={() => setActiveMenu(name)}
      onMouseLeave={() => setActiveMenu(null)}
      className="relative cursor-pointer"
    >
      <div className="flex items-center gap-1 text-gray-700 hover:text-black">
        {label} <ChevronDown size={16} />
      </div>

      {activeMenu === name && (
        <div className="absolute top-8 left-0 w-72 bg-white rounded-2xl shadow-lg p-5 border">
          {children}
        </div>
      )}
    </div>
  );
}

/* Dropdown Item */
function DropdownItem({ icon, text }) {
  return (
    <div className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-gray-100 cursor-pointer">
      <div className="text-gray-600">{icon}</div>
      <span className="text-gray-700 text-sm">{text}</span>
    </div>
  );
}

/* Mobile Item */
function MobileItem({ title }) {
  return <div className="text-gray-700 font-medium border-b pb-2">{title}</div>;
}
