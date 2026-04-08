import Reveal from "./ui/Reveal";

const ITEMS = [
  { num: "01", title: "Authorised", sub: "Siyaram's Stockist" },
  { num: "02", title: "Handpicked", sub: "Banarasi Weaves" },
  { num: "03", title: "Wholesale", sub: "Across Bihar" },
  { num: "04", title: "1000+", sub: "Trusted Families" },
];

export default function TrustStrip() {
  return (
    <section className="py-20 border-y" style={{ borderColor: "rgba(107,31,42,0.15)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {ITEMS.map((item, i) => (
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
  );
}
