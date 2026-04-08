import Reveal from "./ui/Reveal";
import { WA_NUMBER } from "../constants/site";

const CITIES = ["Madhepura", "Supaul", "Purnia", "Khagaria", "Darbhanga", "Katihar"];

export default function Wholesale() {
  return (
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
            {CITIES.map((c) => (
              <span key={c}>· {c} ·</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
