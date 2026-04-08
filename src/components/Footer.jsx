import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { WA_DEFAULT } from "../constants/site";

export default function Footer() {
  return (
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
  );
}
