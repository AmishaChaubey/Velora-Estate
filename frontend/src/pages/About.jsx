import { useState } from "react";
import {
  MapPin, Phone, Mail, ArrowRight, CheckCircle,
  Shield, Users, TrendingUp, Award, Star,
  ChevronRight, Target, Eye, Heart,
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
const milestones = [
  { year: "2009", title: "Founded in Delhi", desc: "Velora Estate was born with a simple mission — make luxury real estate accessible, transparent, and human." },
  { year: "2013", title: "Pan-India Expansion", desc: "Expanded to Mumbai, Bengaluru, and Hyderabad, growing to over 200 verified listings across 6 major cities." },
  { year: "2017", title: "Digital Transformation", desc: "Launched India's first AI-powered property matching platform, reducing search time by 70% for our clients." },
  { year: "2021", title: "5,000 Families Served", desc: "Crossed the milestone of 5,000 successful transactions, cementing our position as India's most trusted name in luxury realty." },
  { year: "2024", title: "Award of Excellence", desc: "Recognized as India's #1 Luxury Real Estate Platform for the 5th consecutive year by the National Realty Awards." },
];

const team = [
  {
    name: "Arjun Malhotra",
    role: "Founder & CEO",
    avatar: "AM",
    desc: "20+ years in luxury real estate. Formerly at JLL and Knight Frank India.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    name: "Priya Nair",
    role: "Chief Operating Officer",
    avatar: "PN",
    desc: "Operational excellence leader with a background in hospitality and property management.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "Rohan Kapoor",
    role: "Head of Acquisitions",
    avatar: "RK",
    desc: "Specialist in premium residential and commercial acquisitions across Tier-1 Indian cities.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Sneha Iyer",
    role: "Head of Client Relations",
    avatar: "SI",
    desc: "Dedicated to delivering white-glove service from first enquiry to final handover.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
];

const values = [
  { Icon: Shield, title: "Integrity First", desc: "Every listing is legally verified. We never compromise on due diligence." },
  { Icon: Eye, title: "Full Transparency", desc: "No hidden charges. No surprises. What you see is exactly what you get." },
  { Icon: Heart, title: "Client Obsession", desc: "We measure success by your satisfaction, not just the transaction." },
  { Icon: Target, title: "Precision Matching", desc: "We don't show you hundreds of options — we show you the right ones." },
];

const awards = [
  { year: "2024", title: "India's Best Luxury Realty Platform", org: "National Realty Awards" },
  { year: "2023", title: "Excellence in Client Service", org: "PropTech India Summit" },
  { year: "2022", title: "Top 50 Most Trusted Brands", org: "Economic Times" },
  { year: "2021", title: "Best Digital Real Estate Platform", org: "India Real Estate Forum" },
];

/* ─── Section Label ──────────────────────────────────────────────────────── */
function SectionLabel({ children, light = false }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-px" style={{ background: light ? "rgba(250,250,239,0.45)" : C.green }} />
      <span className="text-xs font-bold tracking-widest uppercase"
        style={{ color: light ? "rgba(250,250,239,0.6)" : C.green }}>
        {children}
      </span>
    </div>
  );
}

/* ─── Team Card ──────────────────────────────────────────────────────────── */
function TeamCard({ member }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className="rounded-3xl overflow-hidden"
      style={{
        background: "#fff",
        border: `1px solid ${C.greenPale}`,
        transform: hov ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hov ? "0 20px 48px rgba(46,93,66,0.13)" : "0 2px 12px rgba(46,93,66,0.06)",
        transition: "transform 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className="relative overflow-hidden" style={{ height: 240 }}>
        <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-700"
          style={{ transform: hov ? "scale(1.06)" : "scale(1)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,46,34,0.6) 0%, transparent 55%)" }} />
        <div className="absolute bottom-4 left-4">
          <span className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: "rgba(250,250,239,0.15)", color: C.cream, border: "1px solid rgba(250,250,239,0.2)" }}>
            {member.role}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold mb-2 transition-colors"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: hov ? C.green : C.dark }}>
          {member.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{member.desc}</p>
      </div>
    </div>
  );
}

/* ─── Value Card ─────────────────────────────────────────────────────────── */
function ValueCard({ Icon, title, desc }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className="p-6 rounded-2xl transition-all"
      style={{
        background: hov ? C.cream : "#fff",
        border: `1px solid ${hov ? C.greenMid : C.greenPale}`,
        boxShadow: hov ? "0 8px 28px rgba(46,93,66,0.1)" : "none",
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors"
        style={{ background: hov ? C.green : C.greenPale }}>
        <Icon className="w-5 h-5 transition-colors" style={{ color: hov ? C.cream : C.green }} />
      </div>
      <h4 className="font-semibold mb-2" style={{ color: C.dark, fontSize: 15 }}>{title}</h4>
      <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{desc}</p>
    </div>
  );
}

/* ─── About Page ─────────────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <main style={{ background: C.cream, fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── HERO BANNER (Full Width) ───────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden" style={{ height: "92vh", minHeight: 600 }}>
        <img
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1800&q=85"
          alt="About Velora Estate"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(26,46,34,0.92) 0%, rgba(26,46,34,0.65) 55%, rgba(26,46,34,0.2) 100%)" }} />
        {/* Subtle green radial */}
        <div className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${C.green}40 0%, transparent 70%)`, transform: "translate(-20%, 20%)" }} />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-8 w-full">
            <div className="max-w-2xl">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-bold"
                style={{ background: "rgba(250,250,239,0.08)", border: "1px solid rgba(250,250,239,0.18)", color: "rgba(250,250,239,0.7)", letterSpacing: "0.08em" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.greenLight }} />
                OUR STORY
              </div>

              <h1 className="font-bold text-white mb-6"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 1.04 }}>
                Built on Trust,<br />
                <span className="italic" style={{ color: "rgba(250,250,239,0.75)" }}>Driven by Excellence.</span>
              </h1>

              <p className="text-lg leading-relaxed mb-10 max-w-xl"
                style={{ color: "rgba(250,250,239,0.6)" }}>
                For over 15 years, Velora Estate has been the definitive name in India's luxury real estate landscape — connecting discerning buyers, sellers, and investors with properties that truly matter.
              </p>

              <div className="flex flex-wrap gap-8">
                {[
                  { v: "15+", l: "Years of Trust" },
                  { v: "12K+", l: "Properties Listed" },
                  { v: "8,500+", l: "Happy Families" },
                ].map(({ v, l }) => (
                  <div key={l}>
                    <p className="font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, color: C.cream, lineHeight: 1 }}>{v}</p>
                    <p className="text-xs mt-1" style={{ color: "rgba(250,250,239,0.45)", letterSpacing: "0.04em" }}>{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, rgba(250,250,239,0.4), transparent)" }} />
          <p className="text-xs tracking-widest" style={{ color: "rgba(250,250,239,0.3)" }}>SCROLL</p>
        </div>
      </section>

      {/* ── INTRO / MISSION ───────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">
          {/* Left text */}
          <div>
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="font-bold mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem,4vw,3rem)", color: C.dark, lineHeight: 1.08 }}>
              More Than a Real Estate Company — We Are Your Lifelong Property Partner
            </h2>
            <p className="leading-relaxed mb-5" style={{ color: C.muted, fontSize: 15.5 }}>
              Velora Estate was founded in 2009 with a singular purpose: to transform the way India buys, sells, and rents premium property. We believed then — and continue to believe — that every client deserves honesty, expertise, and a seamless experience.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: C.muted, fontSize: 15.5 }}>
              From our modest beginning as a 5-person agency in South Delhi, we've grown into a 200+ strong team operating across 12 major Indian cities. Yet our core philosophy remains unchanged: people over paperwork, relationships over transactions.
            </p>
            <div className="flex flex-col gap-3">
              {["Legally verified listings — every single one", "Zero hidden charges, full transparency", "Dedicated advisor assigned to every client", "Post-sale support and property management"].map(pt => (
                <div key={pt} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: C.green }} />
                  <span className="text-sm" style={{ color: C.text }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right image collage */}
          <div className="relative h-[520px] hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80"
              alt="Interior"
              className="absolute left-0 top-0 rounded-3xl object-cover"
              style={{ width: "65%", height: 350, boxShadow: "0 20px 60px rgba(46,93,66,0.15)" }}
            />
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
              alt="Property"
              className="absolute right-0 bottom-0 rounded-3xl object-cover"
              style={{ width: "58%", height: 270, boxShadow: "0 20px 60px rgba(46,93,66,0.15)", border: `4px solid ${C.cream}` }}
            />
            {/* Green accent block */}
            <div className="absolute rounded-3xl flex flex-col items-center justify-center text-center"
              style={{ background: C.green, width: 130, height: 130, left: "59%", top: "40%", boxShadow: "0 12px 40px rgba(46,93,66,0.35)" }}>
              <p className="font-bold" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, color: C.cream, lineHeight: 1 }}>98%</p>
              <p className="text-xs mt-1 px-3 leading-tight" style={{ color: "rgba(250,250,239,0.6)" }}>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR VALUES ────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: C.bg2 }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <SectionLabel>What We Stand For</SectionLabel>
            <h2 className="font-bold"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", color: C.dark, lineHeight: 1.1 }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(v => <ValueCard key={v.title} {...v} />)}
          </div>
        </div>
      </section>

      {/* ── JOURNEY / TIMELINE ────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: C.cream }}>
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-20">
            <SectionLabel>Our Journey</SectionLabel>
            <h2 className="font-bold"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", color: C.dark }}>
              15 Years of Milestones
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden lg:block"
              style={{ background: C.greenMid }} />

            <div className="flex flex-col gap-12">
              {milestones.map((m, i) => (
                <div key={m.year}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  {/* Text side */}
                  <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                    <div className={`inline-flex items-center gap-2 mb-2 ${i % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                      <span className="text-xs font-bold tracking-widest px-3 py-1 rounded-full"
                        style={{ background: C.greenPale, color: C.green }}>
                        {m.year}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-2"
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: C.dark }}>
                      {m.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{m.desc}</p>
                  </div>

                  {/* Center dot */}
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 hidden lg:flex"
                    style={{ background: C.green, border: `4px solid ${C.cream}`, boxShadow: "0 0 0 1px " + C.greenMid }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: C.cream }} />
                  </div>

                  {/* Spacer side */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL WIDTH IMAGE BREAK ─────────────────────────────────────────── */}
      <section className="relative w-full overflow-hidden" style={{ height: 480 }}>
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1800&q=85"
          alt="Premium Properties"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "rgba(26,46,34,0.72)" }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-2xl px-8">
            <p className="font-bold text-white mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,4vw,3.2rem)", lineHeight: 1.1 }}>
              "We don't just sell properties. We help people find where they truly belong."
            </p>
            <p className="text-sm" style={{ color: "rgba(250,250,239,0.5)" }}>— Arjun Malhotra, Founder & CEO</p>
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
            <div>
              <SectionLabel>The People Behind Velora</SectionLabel>
              <h2 className="font-bold"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,3.5vw,2.8rem)", color: C.dark }}>
                Meet Our Leadership
              </h2>
            </div>
            <p className="text-sm max-w-xs" style={{ color: C.muted, lineHeight: 1.7 }}>
              A team of seasoned professionals who bring decades of collective expertise to every client engagement.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(m => <TeamCard key={m.name} member={m} />)}
          </div>
        </div>
      </section>

      {/* ── AWARDS ────────────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: C.green }}>
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-px w-10 opacity-30" style={{ background: C.cream }} />
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(250,250,239,0.55)" }}>Recognition</span>
              <div className="h-px w-10 opacity-30" style={{ background: C.cream }} />
            </div>
            <h2 className="font-bold"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,3.5vw,2.6rem)", color: C.cream }}>
              Awards & Accolades
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((a, i) => (
              <div key={i} className="flex items-start gap-5 p-5 rounded-2xl"
                style={{ background: "rgba(250,250,239,0.07)", border: "1px solid rgba(250,250,239,0.1)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(250,250,239,0.1)" }}>
                  <Award className="w-5 h-5" style={{ color: "rgba(250,250,239,0.7)" }} />
                </div>
                <div>
                  <span className="text-xs font-bold tracking-widest" style={{ color: "rgba(250,250,239,0.4)" }}>{a.year}</span>
                  <h4 className="font-semibold mt-0.5 mb-1" style={{ color: C.cream, fontSize: 14 }}>{a.title}</h4>
                  <p className="text-xs" style={{ color: "rgba(250,250,239,0.45)" }}>{a.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ───────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: C.cream }}>
        <div className="max-w-5xl mx-auto px-8">
          <div style={{ background: "#fff", border: `0.5px solid ${C.greenMid}`, borderRadius: 28, padding: "56px 52px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "center" }}>
            <div>
              <SectionLabel>Work With Us</SectionLabel>
              <h2 className="font-bold mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", color: C.dark, lineHeight: 1.1 }}>
                Ready to Begin Your Property Journey?
              </h2>
              <p className="leading-relaxed mb-8" style={{ color: C.muted, fontSize: 15 }}>
                Whether you're buying your first home or expanding a portfolio, our advisors are here 7 days a week to guide every step.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: C.bg2 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.green }}>
                    <Phone className="w-4 h-4" style={{ color: C.cream }} />
                  </div>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: C.muted }}>Call us anytime</p>
                    <p className="font-semibold text-sm" style={{ color: C.dark }}>+91 99XXXXXXXX</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: C.bg2 }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.green }}>
                    <Mail className="w-4 h-4" style={{ color: C.cream }} />
                  </div>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: C.muted }}>Email us</p>
                    <p className="font-semibold text-sm" style={{ color: C.dark }}>hello@veloraestate.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p className="font-semibold text-sm mb-5" style={{ color: C.dark, letterSpacing: "0.02em" }}>Send a quick message</p>
              <div className="flex flex-col gap-3">
                <input type="text" placeholder="Your Name"
                  className="w-full outline-none text-sm rounded-xl px-4 py-3 transition-all"
                  style={{ border: `1px solid ${C.greenMid}`, background: C.cream, color: C.dark, fontFamily: "'DM Sans', sans-serif" }}
                  onFocus={e => e.target.style.borderColor = C.green}
                  onBlur={e => e.target.style.borderColor = C.greenMid} />
                <input type="text" placeholder="Phone / Email"
                  className="w-full outline-none text-sm rounded-xl px-4 py-3 transition-all"
                  style={{ border: `1px solid ${C.greenMid}`, background: C.cream, color: C.dark, fontFamily: "'DM Sans', sans-serif" }}
                  onFocus={e => e.target.style.borderColor = C.green}
                  onBlur={e => e.target.style.borderColor = C.greenMid} />
                <textarea placeholder="Your message..."
                  rows={3}
                  className="w-full outline-none text-sm rounded-xl px-4 py-3 resize-none transition-all"
                  style={{ border: `1px solid ${C.greenMid}`, background: C.cream, color: C.dark, fontFamily: "'DM Sans', sans-serif" }}
                  onFocus={e => e.target.style.borderColor = C.green}
                  onBlur={e => e.target.style.borderColor = C.greenMid} />
                <button className="w-full font-semibold text-sm rounded-xl py-4 transition-all hover:opacity-90"
                  style={{ background: C.green, color: C.cream, fontFamily: "'DM Sans', sans-serif" }}>
                  Request a Callback
                </button>
              </div>
              <p className="text-xs text-center mt-3" style={{ color: C.muted }}>We respond within 30 minutes during business hours.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}