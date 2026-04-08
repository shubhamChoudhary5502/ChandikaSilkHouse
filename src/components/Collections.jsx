import { ChevronRight } from "lucide-react";
import Reveal from "./ui/Reveal";
import { COLLECTIONS } from "../data/collections";
import { WA_DEFAULT } from "../constants/site";

export default function Collections() {
  return (
    <section id="collections" className="py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
                <span
                  className="text-[11px] tracking-[0.35em] uppercase"
                  style={{ color: "#6B1F2A" }}
                >
                  The Collection
                </span>
              </div>
              <h2
                className="font-serif-display text-5xl lg:text-7xl"
                style={{ color: "#1A1A1A" }}
              >
                Six houses,
                <br />
                <span style={{ fontStyle: "italic", color: "#6B1F2A" }}>
                  one address.
                </span>
              </h2>
            </div>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noreferrer"
              className="text-xs tracking-[0.25em] uppercase border-b pb-1"
              style={{ borderColor: "#6B1F2A", color: "#6B1F2A" }}
            >
              Enquire on WhatsApp →
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.1}>
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noreferrer"
                className="group block relative overflow-hidden cursor-pointer"
                style={{ aspectRatio: "3/4", background: c.gradient }}
              >
                <div
                  className="absolute inset-0 transition-transform duration-[1.5s] group-hover:scale-110"
                  style={{
                    background: `url(${c.img}) center/cover, ${c.gradient}`,
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 40%, rgba(26,26,26,0.85) 100%)",
                  }}
                />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span
                    className="text-[10px] tracking-[0.3em] uppercase mb-2"
                    style={{ color: "#C5A572" }}
                  >
                    {c.tag}
                  </span>
                  <h3 className="font-serif-display text-3xl lg:text-4xl text-white">
                    {c.name}
                  </h3>
                  <div className="mt-4 flex items-center gap-2 text-xs tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    ENQUIRE <ChevronRight size={14} />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
