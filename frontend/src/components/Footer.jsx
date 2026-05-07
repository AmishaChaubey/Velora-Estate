import { Home, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

const footerLinks = {
  Company: ["About Us", "Our Team", "Careers", "Press", "Blog"],
  Properties: ["Buy a Home", "Rent a Home", "Sell Your Home", "New Listings", "Featured"],
  Support: ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "Cookie Policy"],
};

// const socials = [
//   { Icon: Facebook, href: "#" },
//   { Icon: Twitter, href: "#" },
//   { Icon: Instagram, href: "#" },
//   { Icon: Linkedin, href: "#" },
// ];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 pb-16 border-b border-gray-800">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className="font-bold text-2xl text-white tracking-tight"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  LuxEstate
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-amber-500">
                  Premium Realty
                </span>
              </div>
            </a>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
              Your trusted partner in finding luxury properties. We connect buyers, sellers, and renters with their perfect home.
            </p>

            {/* Newsletter */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-300 mb-3">
                Stay Updated
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-gray-900 border border-gray-800 text-sm text-white placeholder-gray-600 px-4 py-2.5 rounded-xl focus:outline-none focus:border-amber-500 transition-colors"
                />
                <button className="bg-amber-500 hover:bg-amber-400 text-white px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 text-sm font-medium">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-xl border border-gray-800 flex items-center justify-center hover:border-amber-500 hover:text-amber-400 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="space-y-5">
              <h4 className="text-sm font-semibold text-white uppercase tracking-widest">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-500 hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-amber-500 transition-all duration-300" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-10 border-b border-gray-800">
          {[
            { Icon: Phone, label: "Phone", value: "+91 98765 43210" },
            { Icon: Mail, label: "Email", value: "hello@luxestate.com" },
            { Icon: MapPin, label: "Office", value: "Sector 18, Noida, UP" },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl border border-gray-800 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase tracking-widest">{label}</p>
                <p className="text-sm text-gray-300">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© 2026 LuxEstate. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}