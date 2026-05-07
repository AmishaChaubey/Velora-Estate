import { useState, useEffect } from "react";
import { Menu, X, Home, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Buy", href: "#buy" },
  { name: "Rent", href: "#rent" },
  { name: "Sell", href: "#sell" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
      
          <div className="flex flex-col leading-tight">
            <span
              className={`font-bold text-xl tracking-tight transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Velora Estate
            </span>
            <span
              className={`text-[10px] tracking-[0.2em] uppercase font-medium transition-colors ${
                scrolled ? "text-[#2e5d42]" : "text-[#2e5d42]"
              }`}
            >
              Premium Realty
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`relative px-4 py-2 text-medium font-medium rounded-lg transition-all duration-300 group ${
                  activeLink === link.name
                    ? scrolled
                      ? "text-[#2e5d42]"
                      : "text-[#2e5d42]"
                    : scrolled
                    ? "text-gray-600 hover:text-gray-900"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#2e5d42] rounded-full transition-all duration-300 ${
                    activeLink === link.name ? "w-4" : "w-0 group-hover:w-4"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            className={`px-5 py-2 text-sm font-semibold rounded-xl border transition-all duration-300 ${
              scrolled
                ? "border-gray-200 text-gray-700 hover:border-[#2e5d42] hover:text-[#2e5d42] bg-white"
                : "border-white/30 text-white hover:border-white hover:bg-white/10"
            }`}
          >
            Log In
          </button>
          <button className="px-5 py-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-[#2e5d42] to-[#224d34] text-white hover:from-[#2e5d42] hover:to-[#2e5d42] transition-all duration-300 shadow-md hover:shadow-[#3c7756] hover:scale-105 active:scale-100">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled
              ? "text-gray-700 hover:bg-gray-100"
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/98 backdrop-blur-md border-t border-gray-100 px-6 py-4 space-y-1 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveLink(link.name);
                setMenuOpen(false);
              }}
              className={`block px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                activeLink === link.name
                  ? "text-[#2e5d42] bg-amber-50"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 pb-1 flex flex-col gap-2">
            <button className="w-full py-3 text-sm font-semibold rounded-xl border border-gray-200 text-gray-700 hover:border-[#2e5d42] hover:text-[#2e5d42] transition-all">
              Log In
            </button>
            <button className="w-full py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-[#2e5d42] to-[#2e5d42] text-white shadow-md transition-all">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}