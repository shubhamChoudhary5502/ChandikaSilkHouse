import { Star } from "lucide-react";
import Reveal from "./ui/Reveal";
import { REVIEWS } from "../data/reviews";

export default function Reviews() {
  return (
    <section
      className="py-28"
      style={{ backgroundColor: "rgba(197,165,114,0.08)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center mb-16">
            <span
              className="text-[11px] tracking-[0.35em] uppercase"
              style={{ color: "#6B1F2A" }}
            >
              Words from our customers
            </span>
            <h2
              className="font-serif-display text-4xl lg:text-6xl mt-4"
              style={{ color: "#1A1A1A" }}
            >
              Loved across <span style={{ fontStyle: "italic" }}>Bihar.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div
                className="p-8 h-full flex flex-col"
                style={{ backgroundColor: "#FAF7F2" }}
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(r.rating)].map((_, k) => (
                    <Star
                      key={k}
                      size={14}
                      fill="#C5A572"
                      style={{ color: "#C5A572" }}
                    />
                  ))}
                </div>
                <p
                  className="font-serif-display text-lg leading-relaxed flex-grow"
                  style={{ color: "#1A1A1A" }}
                >
                  "{r.text}"
                </p>
                <div className="mt-6 pt-6 border-t" style={{ borderColor: "rgba(107,31,42,0.15)" }}>
                  <div className="font-medium text-sm">{r.name}</div>
                  <div
                    className="text-[10px] tracking-[0.2em] uppercase mt-1"
                    style={{ color: "#6B1F2A" }}
                  >
                    {r.role}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
