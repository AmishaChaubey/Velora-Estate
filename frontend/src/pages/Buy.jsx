   {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: C.cream }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { value: "12K+", label: "Properties Listed", sub: "Across 30+ cities", Icon: TrendingUp },
              { value: "8.5K+", label: "Happy Families", sub: "Trusted every year", Icon: Users },
              { value: "98%", label: "Satisfaction Rate", sub: "Verified reviews", Icon: Star },
              { value: "15+", label: "Years of Trust", sub: "Est. 2009", Icon: Award },
            ].map(({ value, label, sub, Icon }, i) => (
              <div key={label}
                className="relative overflow-hidden rounded-3xl p-7 flex flex-col gap-4"
                style={{
                  background: i === 0 ? C.green : i === 2 ? C.dark : C.cream,
                  border: (i === 1 || i === 3) ? `1.5px solid ${C.greenMid}` : "none",
                  boxShadow: (i === 0 || i === 2) ? "0 16px 48px rgba(26,46,34,0.18)" : "0 2px 16px rgba(46,93,66,0.07)",
                }}>
                {/* bg decoration circle */}
                <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-10"
                  style={{ background: i === 0 || i === 2 ? C.goldLight : C.green }} />

                {/* Icon pill */}
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center"
                  style={{
                    background: i === 0 ? "rgba(250,250,239,0.12)" : i === 2 ? "rgba(250,250,239,0.1)" : C.greenPale,
                  }}>
                  <Icon className="w-5 h-5"
                    style={{ color: i === 0 || i === 2 ? C.goldLight : C.green }} />
                </div>

                {/* Number */}
                <p className="font-bold leading-none"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 46,
                    color: i === 0 || i === 2 ? C.goldLight : C.green,
                  }}>
                  {value}
                </p>

                {/* Labels */}
                <div>
                  <p className="font-semibold text-sm"
                    style={{ color: i === 0 || i === 2 ? C.cream : C.dark }}>
                    {label}
                  </p>
                  <p className="text-xs mt-0.5"
                    style={{ color: i === 0 || i === 2 ? "rgba(250,250,239,0.45)" : C.muted }}>
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>