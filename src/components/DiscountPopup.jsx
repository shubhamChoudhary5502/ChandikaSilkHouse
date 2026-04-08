import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { WA_DISCOUNT } from "../constants/site";

export default function DiscountPopup() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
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
  );
}
