import Reveal from "./ui/Reveal";

export default function Story() {
  return (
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
  );
}
