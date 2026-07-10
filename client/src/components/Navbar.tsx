import logo from "../assets/NexVora.jpeg";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080d19]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-6">

        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="NexVora"
            className="w-11 h-11 rounded-xl object-cover ring-1 ring-white/15"
          />

          <div>
            <h1 className="font-bold text-xl leading-none">
              NexVora
            </h1>

            <p className="text-xs text-primary font-semibold mt-1">
              Digital Studio
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-7 text-sm text-gray-300">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "text-white font-semibold" : "hover:text-white transition"
              }
            >
              {item.label}
            </NavLink>
          ))}

          <NavLink
            to="/order"
            className="bg-primary text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-sky-400 transition"
          >
            Start Project
          </NavLink>
        </div>

      </div>

      <div className="md:hidden border-t border-white/10 px-4 pb-4">
        <div className="flex gap-2 overflow-x-auto pt-4 text-sm text-gray-300">
          {[...navItems, { to: "/order", label: "Order" }].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `shrink-0 rounded-lg px-4 py-2 border ${
                  isActive
                    ? "border-primary bg-primary/10 text-white"
                    : "border-white/10 bg-white/5"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
