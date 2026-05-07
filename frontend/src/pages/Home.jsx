import { useState, useEffect, useRef } from "react";
import {
  Search, MapPin, Bed, Bath, Square, Heart,
  ArrowRight, Star, Shield, TrendingUp, Users,
  Award, ChevronRight, Play, Phone, Mail,
  CheckCircle, ArrowUpRight, ChevronLeft, ChevronRight as ChevronRightIcon,
} from "lucide-react";

/* ─── Design Tokens ──────────────────────────────────────────────────────── */
const C = {
  cream:      "#fafaef",
  green:      "#2e5d42",
  greenLight: "#3a7354",
  greenPale:  "#e8f0eb",
  greenMid:   "#c5daca",
  dark:       "#1a2e22",
  text:       "#3d4f41",
  muted:      "#7a8f7e",
  bg2:        "#f0f4f1",
};

/* ─── Data ───────────────────────────────────────────────────────────────── */
const featuredProperties = [
  {
    id: 1, 
    image: "https://images.pexels.com/photos/33747713/pexels-photo-33747713.png",
    title: "Modern Forest Villa", location: "Sector 15, Noida",
    price: "2.4 Cr", beds: 4, baths: 3, area: "2,800 sq ft",
  },
  {
    id: 2, 
    image: "https://images.pexels.com/photos/35104218/pexels-photo-35104218.jpeg",
    title: "Luxury Sky Apartment", location: "DLF Phase 3, Gurugram",
    price: "85K/mo", beds: 3, baths: 2, area: "1,950 sq ft",
  },
  {
    id: 3, 
    image: "https://images.pexels.com/photos/5186796/pexels-photo-5186796.jpeg",
    title: "Contemporary Penthouse", location: "Aerocity, New Delhi",
    price: "5.1 Cr", beds: 5, baths: 4, area: "4,200 sq ft",
  },
  {
    id: 4, 
    image: "https://images.pexels.com/photos/4497543/pexels-photo-4497543.jpeg",
    title: "Garden Terrace Villa", location: "Indirapuram, Ghaziabad",
    price: "1.8 Cr", beds: 3, baths: 3, area: "2,100 sq ft",
  },
];

const stats = [
  { value: "12K+", label: "Properties Listed" },
  { value: "8.5K+", label: "Happy Families" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Years of Trust" },
];

const testimonials = [
  {
    name: "Priya Sharma", role: "Home Buyer, Noida",
    avatar: "PS", rating: 5,
    quote: "Velora Estate turned our dream into reality. Every step was handled with grace and precision — from the first viewing to the final handover.",
    property: "3BHK Villa, Sector 15",
  },
  {
    name: "Rahul Mehta", role: "Property Investor",
    avatar: "RM", rating: 5,
    quote: "As an investor I've worked with many agencies. Velora Estate is in a different league — transparent, professional, and genuinely invested in your success.",
    property: "Commercial Space, Gurugram",
  },
  {
    name: "Ananya Singh", role: "First-time Buyer",
    avatar: "AS", rating: 5,
    quote: "I was nervous as a first-time buyer but the team made it feel effortless. They found my perfect home in under two weeks!",
    property: "2BHK Apartment, Delhi",
  },
  {
    name: "Vikram Patel", role: "NRI Investor",
    avatar: "VP", rating: 5,
    quote: "Investing from abroad seemed daunting but Velora Estate handled everything remotely. The communication was world-class and the deal was seamless.",
    property: "Penthouse, Aerocity",
  },
  {
    name: "Sunita Reddy", role: "Home Seller",
    avatar: "SR", rating: 5,
    quote: "Sold my property at 12% above my expected price. The marketing strategy and negotiation skills of the team were simply outstanding.",
    property: "4BHK Villa, Noida",
  },
  {
    name: "Arjun Kapoor", role: "Young Professional",
    avatar: "AK", rating: 5,
    quote: "Found my first home in Bengaluru within my budget. The team understood exactly what I needed and never pushed me beyond my limits.",
    property: "Studio Apartment, Bengaluru",
  },
];

const whyUs = [
  { Icon: Shield, title: "Verified Listings", desc: "Every property legally cleared and physically inspected before listing." },
  { Icon: Users, title: "Expert Advisors", desc: "Seasoned agents who negotiate the best deal exclusively for you." },
  { Icon: TrendingUp, title: "Market Intelligence", desc: "Real-time pricing data and neighbourhood growth insights." },
  { Icon: Award, title: "Award Winning", desc: "India's top luxury real estate platform, 5 years running." },
];

/* ─── Property Card ──────────────────────────────────────────────────────── */
function PropertyCard({ p }) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const tagBg = p.tag === "For Sale" ? C.green : p.tag === "For Rent" ? "#2563eb" : "#3a7354";
  const tagColor = "#fff";

  return (
    <div
      className="group relative bg-white rounded-xl overflow-hidden flex flex-col"
      style={{
        boxShadow: hovered ? "0 20px 50px rgba(46,93,66,0.15)" : "0 2px 20px rgba(46,93,66,0.08)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden" style={{ height: 250 }}>
        <img
          src={p.image} alt={p.title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(26,46,34,0.55) 0%, transparent 60%)" }} />
      
        
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: "rgba(255,255,255,0.9)" }}
        >
          <Heart className="w-4 h-4 transition-colors"
            style={{ fill: liked ? "#ef4444" : "transparent", color: liked ? "#ef4444" : "#9ca3af" }} />
        </button>
        <div className="absolute bottom-4 left-4">
          <p className="text-white font-bold"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, letterSpacing: "-0.01em" }}>
            ₹{p.price}
          </p>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-semibold mb-1 transition-colors"
          style={{ color: hovered ? C.green : C.dark, fontFamily: "'Cormorant Garamond', serif", fontSize: 18 }}>
          {p.title}
        </h3>
        <div className="flex items-center gap-1 text-sm mb-4" style={{ color: C.muted }}>
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: C.green }} />
          {p.location}
        </div>
        <div className="flex items-center gap-4 text-xs pt-4 mt-auto"
          style={{ borderTop: `1px solid ${C.greenPale}`, color: C.muted }}>
          <span className="flex items-center gap-1.5">
            <Bed className="w-3.5 h-3.5" style={{ color: C.green }} />{p.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5" style={{ color: C.green }} />{p.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Square className="w-3.5 h-3.5" style={{ color: C.green }} />{p.area}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── SectionLabel ───────────────────────────────────────────────────────── */
function SectionLabel({ children, light = false }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-px" style={{ background: light ? "rgba(250,250,239,0.4)" : C.green }} />
      <span className="text-xs font-bold tracking-widest uppercase"
        style={{ color: light ? "rgba(250,250,239,0.6)" : C.green }}>
        {children}
      </span>
    </div>
  );
}

/* ─── Testimonial Carousel ───────────────────────────────────────────────── */
function TestimonialsSection() {
  const [cur, setCur] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    setFading(true);
    setTimeout(() => {
      setCur((idx + testimonials.length) % testimonials.length);
      setFading(false);
    }, 220);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => goTo(cur + 1), 5000);
    return () => clearInterval(timerRef.current);
  }, [cur]);

  const t = testimonials[cur];

  return (
    <section className="py-28 overflow-hidden" style={{ background: C.green }}>
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 opacity-30" style={{ background: C.cream }} />
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(250,250,239,0.6)" }}>
              Client Stories
            </span>
            <div className="h-px w-12 opacity-30" style={{ background: C.cream }} />
          </div>
          <h2 className="font-bold mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem,4vw,3rem)", color: C.cream, lineHeight: 1.1 }}>
            Voices of Our Community
          </h2>
          <p className="text-sm leading-relaxed max-w-md mx-auto" style={{ color: "rgba(250,250,239,0.45)" }}>
            Real stories from people who found their forever home through Velora Estate.
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: C.cream,
            borderRadius: 24,
            padding: "40px 44px",
            minHeight: 280,
            position: "relative",
            overflow: "hidden",
            opacity: fading ? 0 : 1,
            transform: fading ? "translateY(8px)" : "translateY(0)",
            transition: "opacity 0.22s ease, transform 0.22s ease",
          }}>
          {/* Decorative quote */}
          <div style={{
            position: "absolute", top: 10, right: 28,
            fontSize: 100, lineHeight: 1, color: C.greenPale,
            fontFamily: "Georgia, serif", userSelect: "none",
          }}>"</div>

          {/* Stars */}
          <div className="flex gap-1 mb-5">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4" style={{ fill: C.green, color: C.green }} />
            ))}
          </div>

          {/* Quote */}
          <p className="leading-relaxed mb-5 relative z-10"
            style={{ color: C.text, fontSize: 15.5, lineHeight: 1.8, maxWidth: 620 }}>
            "{t.quote}"
          </p>

          {/* Property pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
            style={{ background: C.greenPale, color: C.green }}>
            <MapPin className="w-3 h-3" />
            {t.property}
          </div>

          <div className="h-px mb-5" style={{ background: C.greenMid }} />

          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold flex-shrink-0"
              style={{ background: C.green, color: C.cream, fontFamily: "'Cormorant Garamond', serif", fontSize: 18 }}>
              {t.avatar}
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: C.dark }}>{t.name}</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>{t.role}</p>
            </div>
            <div className="ml-auto w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: C.greenPale }}>
              <CheckCircle className="w-4 h-4" style={{ color: C.green }} />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => goTo(cur - 1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{ background: "rgba(250,250,239,0.1)", border: "1px solid rgba(250,250,239,0.2)", color: C.cream }}
            onMouseOver={e => e.currentTarget.style.background = "rgba(250,250,239,0.2)"}
            onMouseOut={e => e.currentTarget.style.background = "rgba(250,250,239,0.1)"}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                style={{
                  height: 8,
                  width: i === cur ? 24 : 8,
                  borderRadius: 50,
                  border: "none",
                  background: i === cur ? C.cream : "rgba(250,250,239,0.3)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button
            onClick={() => goTo(cur + 1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{ background: "rgba(250,250,239,0.1)", border: "1px solid rgba(250,250,239,0.2)", color: C.cream }}
            onMouseOver={e => e.currentTarget.style.background = "rgba(250,250,239,0.2)"}
            onMouseOut={e => e.currentTarget.style.background = "rgba(250,250,239,0.1)"}
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Counter */}
        <p className="text-center mt-4 text-xs" style={{ color: "rgba(250,250,239,0.35)" }}>
          {cur + 1} / {testimonials.length}
        </p>
      </div>
    </section>
  );
}

/* ─── Contact Section ────────────────────────────────────────────────────── */
function ContactSection() {
  return (
    <section className="py-24" style={{ background: C.cream }}>
      <div className="max-w-5xl mx-auto px-6">
        <div
          style={{
            background: "#fff",
            border: `0.5px solid ${C.greenMid}`,
            borderRadius: 28,
            padding: "56px 52px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 52,
            alignItems: "center",
          }}>
          {/* Left */}
          <div>
            <SectionLabel>Get In Touch</SectionLabel>
            <h2 className="font-bold mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", color: C.dark, lineHeight: 1.1 }}>
              Have Questions?<br />We're Here.
            </h2>
            <p className="leading-relaxed mb-8" style={{ color: C.muted, fontSize: 15 }}>
              Our advisors are available 7 days a week to guide you through every step of your property journey.
            </p>

            <div className="flex flex-col gap-3">
              {/* Phone */}
              <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: C.bg2 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: C.green }}>
                  <Phone className="w-4 h-4" style={{ color: C.cream }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: C.muted }}>Call us anytime</p>
                  <p className="font-semibold text-sm" style={{ color: C.dark }}>+91 99XXXXXXXX</p>
                </div>
              </div>
              {/* Email */}
              <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: C.bg2 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: C.green }}>
                  <Mail className="w-4 h-4" style={{ color: C.cream }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: C.muted }}>Email us</p>
                  <p className="font-semibold text-sm" style={{ color: C.dark }}>hello@veloraestate.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right – Quick Form */}
          <div>
            <p className="font-semibold text-sm mb-5" style={{ color: C.dark, letterSpacing: "0.02em" }}>
              Send a quick message
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full outline-none text-sm rounded-xl px-4 py-3 transition-all"
                style={{ border: `1px solid ${C.greenMid}`, background: C.cream, color: C.dark, fontFamily: "'DM Sans', sans-serif" }}
                onFocus={e => e.target.style.borderColor = C.green}
                onBlur={e => e.target.style.borderColor = C.greenMid}
              />
              <input
                type="text"
                placeholder="Phone / Email"
                className="w-full outline-none text-sm rounded-xl px-4 py-3 transition-all"
                style={{ border: `1px solid ${C.greenMid}`, background: C.cream, color: C.dark, fontFamily: "'DM Sans', sans-serif" }}
                onFocus={e => e.target.style.borderColor = C.green}
                onBlur={e => e.target.style.borderColor = C.greenMid}
              />
              <select
                className="w-full outline-none text-sm rounded-xl px-4 py-3 cursor-pointer"
                style={{ border: `1px solid ${C.greenMid}`, background: C.cream, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>
                <option>I want to Buy</option>
                <option>I want to Rent</option>
                <option>I want to Sell</option>
                <option>Just exploring</option>
              </select>
              <button
                className="w-full font-semibold text-sm rounded-xl py-4 transition-all hover:opacity-90"
                style={{ background: C.green, color: C.cream, fontFamily: "'DM Sans', sans-serif" }}>
                Request a Callback
              </button>
            </div>
            <p className="text-xs text-center mt-3" style={{ color: C.muted }}>
              We respond within 30 minutes during business hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats Section ──────────────────────────────────────────────────────── */
function StatsSection() {
  return (
    <section style={{ background: C.green }} className="py-10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4"
          style={{ borderLeft: "1px solid rgba(250,250,239,0.12)" }}>
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center text-center py-8 px-6"
              style={{ borderRight: "1px solid rgba(250,250,239,0.12)" }}>
              <p className="font-bold"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, color: C.cream, lineHeight: 1 }}>
                {value}
              </p>
              <div className="w-6 h-px my-2.5" style={{ background: "rgba(250,250,239,0.2)" }} />
              <p className="text-xs" style={{ color: "rgba(250,250,239,0.5)", letterSpacing: "0.02em" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WhyCard ────────────────────────────────────────────────────────────── */
function WhyCard({ Icon, title, desc }) {
  const [hov, setHov] = useState(false);
  return (
    <div className="flex items-start gap-5 p-4 rounded-2xl transition-all"
      style={{ background: hov ? C.cream : "transparent" }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}>
      <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors"
        style={{ background: hov ? C.green : C.greenPale }}>
        <Icon className="w-5 h-5 transition-colors" style={{ color: hov ? C.cream : C.green }} />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-sm mb-1" style={{ color: C.dark }}>{title}</h4>
        <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{desc}</p>
      </div>
      <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0 transition-opacity"
        style={{ color: C.green, opacity: hov ? 1 : 0 }} />
    </div>
  );
}

/* ─── CityButton ─────────────────────────────────────────────────────────── */
function CityButton({ children }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
      style={{
        border: `1.5px solid ${hov ? C.green : C.greenMid}`,
        color: hov ? C.cream : C.green,
        background: hov ? C.green : "transparent",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}>
      {children}
    </button>
  );
}

/* ─── Home ───────────────────────────────────────────────────────────────── */
export default function Home() {
  const [searchTab, setSearchTab] = useState("Buy");

  return (
    <main style={{ background: C.cream, fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/11018238/pexels-photo-11018238.jpeg"
            alt="Luxury Estate"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/80 to-black/90" />
          <div className="absolute bottom-0 right-0 w-[700px] h-[700px] rounded-full opacity-15"
            style={{ background: `radial-gradient(circle, ${C.green} 0%, transparent 70%)` }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-bold"
              style={{ background: "rgba(46,93,66,0.25)", border: "1px solid rgba(46,93,66,0.4)", color: "rgba(250,250,239,0.85)", letterSpacing: "0.07em" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.green }} />
              INDIA'S #1 LUXURY REAL ESTATE
            </div>

            <h1 className="font-bold text-white mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3.2rem,6vw,5.2rem)", lineHeight: 1.04 }}>
              Find Your{" "}
              <span className="italic" style={{ color: "rgba(250,250,239,0.85)" }}>Perfect</span>
              <br />Home, Today.
            </h1>

            <p className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: "rgba(250,250,239,0.65)" }}>
              Thousands of verified premium properties across India — curated for those who expect the very best.
            </p>

            {/* Search */}
            <div className="rounded-2xl p-4"
              style={{ background: "rgba(250,250,239,0.09)", backdropFilter: "blur(20px)", border: "1px solid rgba(250,250,239,0.14)" }}>
              <div className="flex gap-2 mb-4">
                {["Buy", "Rent", "Sell"].map(tab => (
                  <button key={tab} onClick={() => setSearchTab(tab)}
                    className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
                    style={searchTab === tab
                      ? { background: C.green, color: C.cream }
                      : { color: "rgba(250,250,239,0.55)", background: "transparent" }}>
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 items-end">
                <div className="flex-1 flex items-center gap-2 rounded-xl px-4 py-3"
                  style={{ background: C.cream }}>
                  <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: C.green }} />
                  <input type="text" placeholder="City, locality or landmark..."
                    className="text-sm flex-1 outline-none bg-transparent"
                    style={{ color: C.dark }} />
                </div>
                <select className="rounded-xl px-4 py-3 text-sm outline-none cursor-pointer"
                  style={{ background: C.cream, color: C.text, border: "none" }}>
                  <option>Any Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                  <option>Plot</option>
                </select>
                <button className="flex items-center gap-2 font-semibold px-6 py-3 rounded-xl text-sm transition-all hover:opacity-90"
                  style={{ background: C.green, color: C.cream }}>
                  <Search className="w-4 h-4" /> Search
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-5 flex-wrap">
              <span className="text-xs" style={{ color: "rgba(250,250,239,0.4)" }}>Popular:</span>
              {["Delhi NCR", "Mumbai", "Bengaluru", "Pune"].map(city => (
                <button key={city}
                  className="text-xs px-3 py-1.5 rounded-full transition-all"
                  style={{ border: "1px solid rgba(250,250,239,0.2)", color: "rgba(250,250,239,0.5)" }}>
                  {city}
                </button>
              ))}
            </div>
          </div>

          
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <StatsSection />

      {/* ── FEATURED PROPERTIES ───────────────────────────────────────────── */}
      <section id="buy" className="py-28" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
            <div>
              <SectionLabel>Handpicked For You</SectionLabel>
              <h2 className="font-bold"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem,4vw,3rem)", color: C.dark, lineHeight: 1.08 }}>
                Featured Properties
              </h2>
            </div>
            <a href="#" className="inline-flex items-center gap-2 font-semibold text-sm group"
              style={{ color: C.green }}>
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      {/* ── WHY US ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-28" style={{ background: C.bg2 }}>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          {/* Image collage */}
          <div className="relative h-[520px] hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"
              alt="Interior"
              className="absolute left-0 top-0 rounded-xl object-cover"
              style={{ width: "68%", height: 360, boxShadow: "0 20px 60px rgba(46,93,66,0.15)" }}
            />
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
              alt="Kitchen"
              className="absolute right-0 bottom-0 rounded-xl object-cover"
              style={{ width: "58%", height: 280, boxShadow: "0 20px 60px rgba(46,93,66,0.15)", border: `4px solid ${C.cream}` }}
            />
            <div className="absolute rounded-xl flex flex-col items-center justify-center text-center"
              style={{ background: C.green, width: 124, height: 124, left: "60%", top: "42%", boxShadow: "0 12px 30px rgba(46,93,66,0.3)" }}>
              <p className="font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, color: C.cream, lineHeight: 1 }}>15</p>
              <p className="text-xs mt-1 px-2 leading-tight" style={{ color: "rgba(250,250,239,0.65)" }}>Years of Excellence</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionLabel>Why Velora Estate</SectionLabel>
            <h2 className="font-bold mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", color: C.dark, lineHeight: 1.1 }}>
              Your Trusted Real Estate Partner
            </h2>
            <p className="leading-relaxed mb-10" style={{ color: C.muted, fontSize: 15.5 }}>
              With over 15 years of experience and thousands of satisfied clients, we deliver
              transparency, expertise, and genuine care in every transaction.
            </p>
            <div className="flex flex-col gap-3">
              {whyUs.map(({ Icon, title, desc }) => (
                <WhyCard key={title} Icon={Icon} title={title} desc={desc} />
              ))}
            </div>
            <button className="mt-10 inline-flex items-center gap-2 font-semibold px-7 py-4 rounded-2xl text-sm transition-all hover:opacity-90"
              style={{ background: C.green, color: C.cream }}>
              Learn More About Us <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── SELL CTA ──────────────────────────────────────────────────────── */}
      <section id="sell" className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=80"
            alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${C.green}55 0%, transparent 70%)`, transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(46,93,66,0.15) 0%, transparent 70%)`, transform: "translate(-30%, 30%)" }} />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest mb-8"
            style={{ background: "rgba(46,93,66,0.2)", border: "1px solid rgba(46,93,66,0.35)", color: "rgba(250,250,239,0.8)" }}>
            SELL WITH CONFIDENCE
          </div>
          <h2 className="font-bold text-white mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem,5vw,4.2rem)", lineHeight: 1.05 }}>
            Ready to Sell Your Property at the Best Price?
          </h2>
          <p className="text-lg leading-relaxed mb-12 max-w-2xl mx-auto"
            style={{ color: "rgba(250,250,239,0.5)" }}>
            List with Velora Estate and connect with thousands of verified buyers. Our team handles
            valuation, marketing, negotiation and closing — all for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-9 py-4 font-semibold rounded-2xl text-sm transition-all hover:opacity-90"
              style={{ background: C.green, color: C.cream }}>
              List Your Property
            </button>
            <button className="px-9 py-4 font-semibold rounded-2xl text-sm flex items-center justify-center gap-3 transition-all hover:bg-white/5"
              style={{ border: "1px solid rgba(250,250,239,0.15)", color: C.cream }}>
              <div className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "rgba(250,250,239,0.1)" }}>
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <TestimonialsSection />

      {/* ── RENT ──────────────────────────────────────────────────────────── */}
      <section id="rent" className="py-28" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionLabel>Rentals</SectionLabel>
            <h2 className="font-bold mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", color: C.dark, lineHeight: 1.1 }}>
              Find the Perfect Rental Across India
            </h2>
            <p className="leading-relaxed mb-8" style={{ color: C.muted, fontSize: 15.5 }}>
              Curated rentals — short-term, long-term, furnished and unfurnished — in top cities
              chosen for lifestyle and connectivity.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              {["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Hyderabad", "Chennai"].map(city => (
                <CityButton key={city}>{city}</CityButton>
              ))}
            </div>
            <button className="inline-flex items-center gap-2 font-semibold px-7 py-4 rounded-2xl text-sm transition-all hover:opacity-90"
              style={{ background: C.green, color: C.cream }}>
              Browse All Rentals <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative h-96 rounded-xl overflow-hidden"
            style={{ boxShadow: "0 24px 70px rgba(46,93,66,0.18)" }}>
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80"
              alt="Rental" className="w-full h-full object-cover"
            />
            <div className="absolute inset-0"
              style={{ background: `linear-gradient(to top, ${C.dark}cc 0%, transparent 60%)` }} />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="font-bold text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22 }}>
                  2,400+ Rentals
                </p>
                <p className="text-xs mt-1" style={{ color: "rgba(250,250,239,0.55)" }}>Updated daily</p>
              </div>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: C.green, color: C.cream }}>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────────────────────── */}
      <ContactSection />

    </main>
  );
}