import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { WA_DEFAULT } from "../constants/site";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scroll = useSmoothScroll();
  const scrollTo = (id) => scroll(id, () => setMenuOpen(false));

  return (
    <nav
      style={{ backgroundColor: "rgba(250, 247, 242, 0.92)", backdropFilter: "blur(12px)" }}
      className="sticky top-0 z-30 border-b"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
        <button onClick={() => scrollTo("hero")} className="flex flex-col items-start">
          <span
            className="font-serif-display text-2xl lg:text-3xl leading-none"
            style={{ color: "#6B1F2A" }}
          >
            Chandika
          </span>
          <span
            className="text-[10px] tracking-[0.3em] mt-0.5"
            style={{ color: "#C5A572" }}
          >
            SILK HOUSE · SAHARSA
          </span>
        </button>

        <div className="hidden lg:flex items-center gap-10 text-sm tracking-wide">
          {["collections", "lookbook", "story", "wholesale", "visit", "feedback"].map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              className="uppercase hover:opacity-60 transition"
              style={{ color: "#1A1A1A" }}
            >
              {s}
            </button>
          ))}
        </div>

        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noreferrer"
          className="hidden lg:inline-block px-5 py-2.5 text-xs tracking-widest uppercase border transition hover:bg-[#6B1F2A] hover:text-white"
          style={{ borderColor: "#6B1F2A", color: "#6B1F2A" }}
        >
          Enquire
        </a>

        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t overflow-hidden"
            style={{ backgroundColor: "#FAF7F2" }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {["collections", "lookbook", "story", "wholesale", "visit", "feedback"].map((s) => (
                <button
                  key={s}
                  onClick={() => scrollTo(s)}
                  className="uppercase text-sm tracking-widest text-left"
                >
                  {s}
                </button>
              ))}
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 text-xs tracking-widest uppercase text-center mt-2"
                style={{ backgroundColor: "#6B1F2A", color: "#FAF7F2" }}
              >
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
