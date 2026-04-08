import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Reveal from "./ui/Reveal";

export default function Visit() {
  return (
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
  );
}
