import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

export default function Hero() {
  const scrollTo = useSmoothScroll();

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center overflow-hidden grain"
      style={{ background: "linear-gradient(135deg, #FAF7F2 0%, #6B1F2A 100%)" }}
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 kenburns"
          style={{
            background:
              "url('/images/banarasi-maroon.png') center/cover, linear-gradient(135deg, #6B1F2A 0%, #C5A572 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(250,247,242,0.95) 0%, rgba(250,247,242,0.7) 40%, rgba(107,31,42,0.3) 100%)",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div style={{ backgroundColor: "#C5A572" }} className="h-px w-12" />
            <span
              className="text-[11px] tracking-[0.35em] uppercase"
              style={{ color: "#6B1F2A" }}
            >
              Est. Saharsa, Bihar
            </span>
          </div>

          <h1
            className="font-serif-display text-5xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-tight"
            style={{ color: "#1A1A1A" }}
          >
            Six yards of
            <br />
            <span style={{ color: "#6B1F2A", fontStyle: "italic" }}>
              Saharsa's
            </span>{" "}
            finest.
          </h1>

          <p
            className="mt-8 text-base lg:text-lg max-w-xl leading-relaxed"
            style={{ color: "#1A1A1A", opacity: 0.75 }}
          >
            Authentic Banarasi, Bhagalpuri & Siyaram's — handpicked for the
            women and men of Bihar. Wholesale and retail, under one roof in
            Marufganj.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo("collections")}
              className="group px-8 py-4 text-xs tracking-[0.25em] uppercase transition flex items-center justify-center gap-3"
              style={{ backgroundColor: "#6B1F2A", color: "#FAF7F2" }}
            >
              Explore Collection
              <ChevronRight
                size={16}
                className="group-hover:translate-x-1 transition"
              />
            </button>
            <button
              onClick={() => scrollTo("visit")}
              className="px-8 py-4 text-xs tracking-[0.25em] uppercase border transition hover:bg-black hover:text-white"
              style={{ borderColor: "#1A1A1A" }}
            >
              Visit the Store
            </button>
          </div>
        </motion.div>

        {/* Floating side label */}
        <div className="hidden lg:block absolute right-12 bottom-20 text-right">
          <div
            className="text-[10px] tracking-[0.4em] uppercase mb-2"
            style={{ color: "#6B1F2A" }}
          >
            Scroll to discover
          </div>
          <div
            style={{ backgroundColor: "#6B1F2A" }}
            className="h-16 w-px ml-auto"
          />
        </div>
      </div>
    </section>
  );
}
