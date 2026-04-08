import { Sparkles } from "lucide-react";
import Reveal from "./ui/Reveal";
import { LOOKBOOK } from "../data/lookbook";

const MARQUEE_WORDS = [
  "Banarasi",
  "Bhagalpuri",
  "Siyaram's",
  "Salwar Suits",
  "Wholesale",
  "Retail",
  "Since Generations",
];

export default function Lookbook() {
  return (
    <>
      <section id="lookbook" className="py-28" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-20">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
                <span
                  className="text-[11px] tracking-[0.35em] uppercase"
                  style={{ color: "#C5A572" }}
                >
                  The Lookbook
                </span>
                <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
              </div>
              <h2 className="font-serif-display text-5xl lg:text-7xl text-white">
                Edits for every
                <br />
                <span style={{ fontStyle: "italic", color: "#C5A572" }}>
                  occasion
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LOOKBOOK.map((l, i) => (
              <Reveal key={l.title} delay={i * 0.15}>
                <div className="group cursor-pointer">
                  <div
                    className="relative overflow-hidden mb-6"
                    style={{ aspectRatio: "3/4", background: l.gradient }}
                  >
                    <div
                      className="absolute inset-0 transition-transform duration-[1.5s] group-hover:scale-105"
                      style={{
                        background: `url(${l.img}) center/cover, ${l.gradient}`,
                      }}
                    />
                  </div>
                  <span
                    className="text-[10px] tracking-[0.3em] uppercase"
                    style={{ color: "#C5A572" }}
                  >
                    {l.subtitle}
                  </span>
                  <h3 className="font-serif-display text-2xl text-white mt-2">
                    {l.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <section
        className="py-8 border-y overflow-hidden"
        style={{ borderColor: "rgba(107,31,42,0.15)" }}
      >
        <div className="marquee whitespace-nowrap">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-12 pr-12">
              {MARQUEE_WORDS.map((t, i) => (
                <div key={i} className="flex items-center gap-12">
                  <span
                    className="font-serif-display text-4xl lg:text-6xl"
                    style={{
                      color: i % 2 === 0 ? "#6B1F2A" : "#1A1A1A",
                      fontStyle: i % 2 === 0 ? "italic" : "normal",
                    }}
                  >
                    {t}
                  </span>
                  <Sparkles size={20} style={{ color: "#C5A572" }} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
