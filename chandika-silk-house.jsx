import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Star,
  ChevronRight,
  Menu,
  Sparkles,
  Send,
  Check,
} from "lucide-react";

// ---------- Constants ----------
const WA_NUMBER = "919122821478";
const WA_DEFAULT = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "Hi Chandika Silk House, I'm interested in your collection."
)}`;
const WA_DISCOUNT = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "Hi, I'd like to claim my 50% first-order discount (CHANDIKA50)."
)}`;

const COLLECTIONS = [
  {
    name: "Banarasi Sarees",
    tag: "Heirloom weaves",
    img: "/images/banarasi-red.png",
    gradient: "linear-gradient(135deg, #6B1F2A 0%, #C5A572 100%)",
  },
  {
    name: "Bhagalpuri Chadar",
    tag: "Bihar's pride",
    img: "/images/bhagalpuri-yellow.png",
    gradient: "linear-gradient(135deg, #2C1810 0%, #8B4513 100%)",
  },
  {
    name: "Siyaram's Suiting",
    tag: "Authorised stockist",
    img: "/images/siyaram-stack.png",
    gradient: "linear-gradient(135deg, #1A1A1A 0%, #4A4A4A 100%)",
  },
  {
    name: "Salwar Suits",
    tag: "Everyday elegance",
    img: "/images/salwar-black.png",
    gradient: "linear-gradient(135deg, #C5A572 0%, #6B1F2A 100%)",
  },
  {
    name: "Silk & Cotton Sarees",
    tag: "Wholesale + retail",
    img: "/images/silk-cream-pink.png",
    gradient: "linear-gradient(135deg, #4A0E1F 0%, #C5A572 100%)",
  },
  {
    name: "Men's Essentials",
    tag: "Daily comfort",
    img: "/images/mens-essentials.png",
    gradient: "linear-gradient(135deg, #1A1A1A 0%, #6B1F2A 100%)",
  },
];

const LOOKBOOK = [
  {
    title: "For the bride's sister",
    subtitle: "Wedding 2026 Edit",
    img: "/images/banarasi-maroon.png",
    gradient: "linear-gradient(160deg, #6B1F2A 0%, #2C0A10 100%)",
  },
  {
    title: "For Chhath morning",
    subtitle: "Festive Whites & Reds",
    img: "/images/silk-pink-paithani.png",
    gradient: "linear-gradient(160deg, #C5A572 0%, #6B1F2A 100%)",
  },
  {
    title: "For everyday grace",
    subtitle: "Cotton Edit",
    img: "/images/bhagalpuri-stack.png",
    gradient: "linear-gradient(160deg, #2C1810 0%, #C5A572 100%)",
  },
];

const REVIEWS = [
  {
    name: "Priya Sharma",
    role: "Saharsa",
    text: "I bought my engagement saree from Chandika Silk House. The Banarasi collection is unmatched in the entire region. Mithilesh ji personally helped me pick.",
    rating: 5,
  },
  {
    name: "Rakesh Kumar",
    role: "Wholesale buyer, Madhepura",
    text: "Sourcing Siyaram's fabrics for my shop has never been easier. Genuine stock, fair pricing, and quick delivery across Bihar.",
    rating: 5,
  },
  {
    name: "Anjali Devi",
    role: "Saharsa",
    text: "Three generations of my family shop here. The Bhagalpuri chadar quality is the best I've seen anywhere.",
    rating: 5,
  },
];

// ---------- Reusable: Reveal on scroll ----------
function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ---------- Main Component ----------
export default function ChandikaSilkHouse() {
  const [showBar, setShowBar] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pulseWA, setPulseWA] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const i = setInterval(() => {
      setPulseWA(true);
      setTimeout(() => setPulseWA(false), 1500);
    }, 4000);
    return () => clearInterval(i);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#FAF7F2",
        color: "#1A1A1A",
      }}
      className="min-h-screen overflow-x-hidden"
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600&display=swap');
        .font-serif-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
        .grain::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E");
          opacity: 0.06;
          pointer-events: none;
          mix-blend-mode: multiply;
        }
        @keyframes kenburns {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.15) translate(-2%, -2%); }
        }
        .kenburns { animation: kenburns 20s ease-out infinite alternate; }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .pulse-ring { animation: pulseRing 1.5s ease-out; }
        .marquee {
          display: flex;
          animation: marquee 40s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* ---------- Announcement Bar ---------- */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            style={{ backgroundColor: "#6B1F2A" }}
            className="overflow-hidden relative z-40"
          >
            <div className="flex items-center justify-center px-4 py-2.5 relative">
              <p
                style={{ color: "#C5A572" }}
                className="text-xs sm:text-sm tracking-wider text-center"
              >
                ✦ UP TO 50% OFF ON FIRST ORDERS — VISIT OUR SAHARSA STORE OR
                WHATSAPP US ✦
              </p>
              <button
                onClick={() => setShowBar(false)}
                style={{ color: "#C5A572" }}
                className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70"
                aria-label="Close announcement"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Navigation ---------- */}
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

      {/* ---------- HERO ---------- */}
      <section id="hero" className="relative min-h-[92vh] flex items-center overflow-hidden grain" style={{ background: "linear-gradient(135deg, #FAF7F2 0%, #6B1F2A 100%)" }}>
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

      {/* ---------- Trust Strip ---------- */}
      <section className="py-20 border-y" style={{ borderColor: "rgba(107,31,42,0.15)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              { num: "01", title: "Authorised", sub: "Siyaram's Stockist" },
              { num: "02", title: "Handpicked", sub: "Banarasi Weaves" },
              { num: "03", title: "Wholesale", sub: "Across Bihar" },
              { num: "04", title: "1000+", sub: "Trusted Families" },
            ].map((item, i) => (
              <Reveal key={item.num} delay={i * 0.1}>
                <div>
                  <div
                    className="font-serif-display text-xs mb-4"
                    style={{ color: "#C5A572" }}
                  >
                    {item.num}
                  </div>
                  <h3
                    className="font-serif-display text-3xl lg:text-4xl mb-2"
                    style={{ color: "#1A1A1A" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-xs tracking-[0.2em] uppercase"
                    style={{ color: "#6B1F2A" }}
                  >
                    {item.sub}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Collections ---------- */}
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
                    <h3
                      className="font-serif-display text-3xl lg:text-4xl text-white"
                    >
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

      {/* ---------- Lookbook ---------- */}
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
              {[
                "Banarasi",
                "Bhagalpuri",
                "Siyaram's",
                "Salwar Suits",
                "Wholesale",
                "Retail",
                "Since Generations",
              ].map((t, i) => (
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

      {/* ---------- Story ---------- */}
      <section id="story" className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/5", background: "linear-gradient(135deg, #6B1F2A 0%, #2C0A10 100%)" }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "url('https://images.unsplash.com/photo-1583391733975-b1bba4eef3a4?w=1200&q=80') center/cover, linear-gradient(135deg, #6B1F2A 0%, #2C0A10 100%)",
                }}
              />
              <div
                className="absolute bottom-6 left-6 right-6 p-6"
                style={{ backgroundColor: "rgba(250,247,242,0.95)" }}
              >
                <div className="font-serif-display text-2xl" style={{ color: "#6B1F2A" }}>
                  Mr. Mithilesh Kumar Choudhary
                </div>
                <div className="text-xs tracking-widest uppercase mt-1 opacity-60">
                  Proprietor
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
                <span
                  className="text-[11px] tracking-[0.35em] uppercase"
                  style={{ color: "#6B1F2A" }}
                >
                  Our Story
                </span>
              </div>
              <h2
                className="font-serif-display text-4xl lg:text-6xl mb-8"
                style={{ color: "#1A1A1A" }}
              >
                A house built on
                <br />
                <span style={{ fontStyle: "italic", color: "#6B1F2A" }}>
                  trust & thread.
                </span>
              </h2>
              <div className="space-y-5 text-base leading-relaxed opacity-80">
                <p>
                  In the heart of Marufganj, Saharsa, Chandika Silk House has
                  been draping the women and men of Bihar in fabrics chosen
                  with care. Founded by Mr. Mithilesh Kumar Choudhary, the shop
                  began with a simple idea — that authentic cloth deserves an
                  honest price.
                </p>
                <p>
                  From Banarasi sarees woven on heritage looms, to the cool
                  drape of Bhagalpuri chadar, to the trusted suiting of
                  Siyaram's — every yard on our shelves has been picked,
                  inspected, and approved by the family itself.
                </p>
                <p>
                  Today, we serve thousands of retail customers in Saharsa, and
                  supply wholesale fabric to shops across Madhepura, Supaul,
                  Purnia, Khagaria, Darbhanga, and Katihar.
                </p>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <div style={{ backgroundColor: "#6B1F2A" }} className="h-px w-12" />
                <span className="text-xs tracking-[0.25em] uppercase" style={{ color: "#6B1F2A" }}>
                  Made with care, since generations
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Wholesale CTA ---------- */}
      <section
        id="wholesale"
        className="relative py-32 grain overflow-hidden"
        style={{ backgroundColor: "#6B1F2A" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1606293459243-d0e0d6c33d4d?w=1800&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <span
              className="text-[11px] tracking-[0.35em] uppercase"
              style={{ color: "#C5A572" }}
            >
              For Shopkeepers
            </span>
            <h2 className="font-serif-display text-5xl lg:text-8xl text-white mt-6 leading-[0.95]">
              Buying for
              <br />
              <span style={{ color: "#C5A572", fontStyle: "italic" }}>
                your shop?
              </span>
            </h2>
            <p className="text-white opacity-80 mt-8 max-w-2xl mx-auto text-lg">
              We supply authentic Siyaram's, Banarasi, Bhagalpuri and fancy
              sarees in bulk to retailers across Bihar. Fair rates. Genuine
              stock. Direct from Marufganj, Saharsa.
            </p>
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  "Hi, I'm a shopkeeper interested in wholesale enquiries."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-10 py-4 text-xs tracking-[0.25em] uppercase"
                style={{ backgroundColor: "#C5A572", color: "#1A1A1A" }}
              >
                Wholesale Enquiry →
              </a>
              <a
                href="tel:+919122821478"
                className="px-10 py-4 text-xs tracking-[0.25em] uppercase border text-white hover:bg-white hover:text-[#6B1F2A] transition"
                style={{ borderColor: "rgba(255,255,255,0.4)" }}
              >
                Call: 91228 21478
              </a>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs tracking-widest uppercase" style={{ color: "#C5A572" }}>
              {["Madhepura", "Supaul", "Purnia", "Khagaria", "Darbhanga", "Katihar"].map(
                (c) => (
                  <span key={c}>· {c} ·</span>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Visit Us ---------- */}
      <section id="visit" className="py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
                <span
                  className="text-[11px] tracking-[0.35em] uppercase"
                  style={{ color: "#6B1F2A" }}
                >
                  Visit the Store
                </span>
                <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
              </div>
              <h2
                className="font-serif-display text-5xl lg:text-7xl"
                style={{ color: "#1A1A1A" }}
              >
                Find us in
                <br />
                <span style={{ fontStyle: "italic", color: "#6B1F2A" }}>
                  Marufganj.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-10">
            <Reveal>
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: "4/3" }}
              >
                <iframe
                  title="Chandika Silk House Map"
                  src="https://www.google.com/maps?q=Marufganj+Saharsa+Bihar+852201&output=embed"
                  className="absolute inset-0 w-full h-full grayscale"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="space-y-8 lg:pl-8">
                <div className="flex gap-5">
                  <MapPin size={22} style={{ color: "#6B1F2A" }} className="flex-shrink-0 mt-1" />
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase mb-2"
                      style={{ color: "#C5A572" }}
                    >
                      Address
                    </div>
                    <p className="text-base leading-relaxed">
                      R S Complex, Marufganj
                      <br />
                      Saharsa, Bihar — 852201
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Phone size={22} style={{ color: "#6B1F2A" }} className="flex-shrink-0 mt-1" />
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase mb-2"
                      style={{ color: "#C5A572" }}
                    >
                      Call
                    </div>
                    <a href="tel:+919122821478" className="block hover:opacity-60 transition">
                      +91 91228 21478
                    </a>
                    <a href="tel:+916205161197" className="block hover:opacity-60 transition">
                      +91 62051 61197
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Mail size={22} style={{ color: "#6B1F2A" }} className="flex-shrink-0 mt-1" />
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase mb-2"
                      style={{ color: "#C5A572" }}
                    >
                      Email
                    </div>
                    <a
                      href="mailto:chandikasilkhouse@gmail.com"
                      className="hover:opacity-60 transition"
                    >
                      chandikasilkhouse@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Clock size={22} style={{ color: "#6B1F2A" }} className="flex-shrink-0 mt-1" />
                  <div>
                    <div
                      className="text-[10px] tracking-[0.3em] uppercase mb-2"
                      style={{ color: "#C5A572" }}
                    >
                      Hours
                    </div>
                    <p>Monday – Sunday</p>
                    <p className="opacity-70">10:00 AM – 9:00 PM</p>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps?q=Marufganj+Saharsa+Bihar+852201"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-4 px-8 py-4 text-xs tracking-[0.25em] uppercase"
                  style={{ backgroundColor: "#1A1A1A", color: "#FAF7F2" }}
                >
                  Get Directions →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Reviews ---------- */}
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

      {/* ---------- Feedback ---------- */}
      <FeedbackSection />

      {/* ---------- Footer ---------- */}
      <footer style={{ backgroundColor: "#1A1A1A" }} className="pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="font-serif-display text-4xl" style={{ color: "#C5A572" }}>
                Chandika
              </div>
              <div
                className="text-[10px] tracking-[0.3em] mt-1 mb-6"
                style={{ color: "#C5A572", opacity: 0.7 }}
              >
                SILK HOUSE · SAHARSA
              </div>
              <p className="text-white opacity-60 max-w-md leading-relaxed">
                Authentic Banarasi, Bhagalpuri & Siyaram's fabrics — wholesale
                and retail, from the heart of Marufganj.
              </p>
              <div className="flex gap-4 mt-8">
                <a href="#" className="text-white opacity-60 hover:opacity-100">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-white opacity-60 hover:opacity-100">
                  <Facebook size={20} />
                </a>
                <a href={WA_DEFAULT} target="_blank" rel="noreferrer" className="text-white opacity-60 hover:opacity-100">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-white opacity-50 mb-5">
                Visit
              </div>
              <p className="text-white opacity-80 leading-relaxed text-sm">
                R S Complex, Marufganj
                <br />
                Saharsa, Bihar 852201
              </p>
            </div>

            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-white opacity-50 mb-5">
                Reach
              </div>
              <a href="tel:+919122821478" className="block text-white opacity-80 text-sm mb-1">
                +91 91228 21478
              </a>
              <a href="tel:+916205161197" className="block text-white opacity-80 text-sm mb-1">
                +91 62051 61197
              </a>
              <a
                href="mailto:chandikasilkhouse@gmail.com"
                className="block text-white opacity-80 text-sm mt-2"
              >
                chandikasilkhouse@gmail.com
              </a>
            </div>
          </div>

          <div
            className="pt-8 border-t flex flex-col md:flex-row justify-between gap-4 text-xs"
            style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
          >
            <div>© {new Date().getFullYear()} Chandika Silk House. All rights reserved.</div>
            <div>Proprietor: Mithilesh Kumar Choudhary</div>
          </div>
        </div>
      </footer>

      {/* ---------- Floating WhatsApp ---------- */}
      <a
        href={WA_DEFAULT}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
      >
        {pulseWA && (
          <span
            className="absolute inset-0 rounded-full pulse-ring"
            style={{ backgroundColor: "#25D366" }}
          />
        )}
        <MessageCircle size={26} color="white" className="relative z-10" />
      </a>

      {/* ---------- 50% OFF Popup ---------- */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(26,26,26,0.7)", backdropFilter: "blur(6px)" }}
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full p-10 lg:p-12"
              style={{
                backgroundColor: "#FAF7F2",
                border: "1px solid #C5A572",
                boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
              }}
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 hover:opacity-60"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="text-center">
                <Sparkles
                  size={28}
                  style={{ color: "#C5A572" }}
                  className="mx-auto mb-4"
                />
                <div
                  className="text-[10px] tracking-[0.3em] uppercase mb-3"
                  style={{ color: "#6B1F2A" }}
                >
                  A gift for you
                </div>
                <h3
                  className="font-serif-display text-3xl lg:text-4xl leading-tight"
                  style={{ color: "#1A1A1A" }}
                >
                  Welcome to
                  <br />
                  <span style={{ fontStyle: "italic", color: "#6B1F2A" }}>
                    Chandika Silk House
                  </span>
                </h3>
                <p
                  className="font-serif-display text-xl mt-6"
                  style={{ color: "#1A1A1A" }}
                >
                  Enjoy up to{" "}
                  <span style={{ color: "#6B1F2A" }} className="font-semibold">
                    50% OFF
                  </span>{" "}
                  on your first purchase
                </p>

                <div
                  className="mt-8 mb-8 py-5 border-y"
                  style={{ borderColor: "#C5A572" }}
                >
                  <div
                    className="text-[9px] tracking-[0.3em] uppercase mb-2"
                    style={{ color: "#C5A572" }}
                  >
                    Use Code
                  </div>
                  <div
                    className="font-serif-display text-3xl tracking-widest"
                    style={{ color: "#6B1F2A" }}
                  >
                    CHANDIKA50
                  </div>
                </div>

                <p className="text-xs opacity-60 mb-8">
                  Show this code at our Saharsa store or mention it on
                  WhatsApp.
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href={WA_DISCOUNT}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full py-4 text-xs tracking-[0.25em] uppercase"
                    style={{ backgroundColor: "#6B1F2A", color: "#FAF7F2" }}
                  >
                    Claim on WhatsApp
                  </a>
                  <button
                    onClick={() => setShowPopup(false)}
                    className="block w-full py-4 text-xs tracking-[0.25em] uppercase border"
                    style={{ borderColor: "#1A1A1A" }}
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------- Feedback Section ----------
function FeedbackSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "retail",
    rating: 0,
    feedback: "",
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="feedback" className="py-28">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
              <span
                className="text-[11px] tracking-[0.35em] uppercase"
                style={{ color: "#6B1F2A" }}
              >
                Your Voice
              </span>
              <div style={{ backgroundColor: "#C5A572" }} className="h-px w-8" />
            </div>
            <h2
              className="font-serif-display text-5xl lg:text-7xl"
              style={{ color: "#1A1A1A" }}
            >
              Tell us how
              <br />
              <span style={{ fontStyle: "italic", color: "#6B1F2A" }}>
                we did.
              </span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="p-8 lg:p-12 space-y-8"
              style={{ backgroundColor: "rgba(197,165,114,0.08)" }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: "#6B1F2A" }}>
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-b py-2 focus:outline-none"
                    style={{ borderColor: "#1A1A1A" }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: "#6B1F2A" }}>
                    Phone / WhatsApp
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-transparent border-b py-2 focus:outline-none"
                    style={{ borderColor: "#1A1A1A" }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: "#6B1F2A" }}>
                  You shopped as
                </label>
                <div className="flex gap-6">
                  {["retail", "wholesale"].map((t) => (
                    <label key={t} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="type"
                        value={t}
                        checked={form.type === t}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-4 h-4 accent-[#6B1F2A]"
                      />
                      <span className="capitalize text-sm">{t} Customer</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: "#6B1F2A" }}>
                  Rate Your Experience
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setForm({ ...form, rating: n })}
                      onMouseEnter={() => setHoverRating(n)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        size={32}
                        fill={(hoverRating || form.rating) >= n ? "#C5A572" : "transparent"}
                        style={{ color: "#C5A572" }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: "#6B1F2A" }}>
                  Your Feedback
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.feedback}
                  onChange={(e) => setForm({ ...form, feedback: e.target.value })}
                  className="w-full bg-transparent border-b py-2 focus:outline-none resize-none"
                  style={{ borderColor: "#1A1A1A" }}
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-12 py-4 text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-3"
                style={{ backgroundColor: "#6B1F2A", color: "#FAF7F2" }}
              >
                Submit Feedback <Send size={14} />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 text-center"
              style={{ backgroundColor: "rgba(197,165,114,0.1)" }}
            >
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-6"
                style={{ backgroundColor: "#6B1F2A" }}
              >
                <Check size={28} color="#C5A572" />
              </div>
              <h3
                className="font-serif-display text-4xl mb-4"
                style={{ color: "#1A1A1A" }}
              >
                Thank you, <span style={{ fontStyle: "italic", color: "#6B1F2A" }}>truly.</span>
              </h3>
              <p className="opacity-70 max-w-md mx-auto mb-8">
                Your words help us serve Saharsa better. We'd be honoured if
                you'd share your experience on Google too.
              </p>
              <a
                href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID"
                target="_blank"
                rel="noreferrer"
                className="inline-block px-10 py-4 text-xs tracking-[0.25em] uppercase"
                style={{ backgroundColor: "#1A1A1A", color: "#FAF7F2" }}
              >
                Leave a Google Review →
              </a>
            </motion.div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
