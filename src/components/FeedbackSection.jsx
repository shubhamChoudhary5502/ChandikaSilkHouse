import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Send, Check } from "lucide-react";
import Reveal from "./ui/Reveal";

export default function FeedbackSection() {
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
