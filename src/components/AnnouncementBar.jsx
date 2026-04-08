import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function AnnouncementBar() {
  const [showBar, setShowBar] = useState(true);

  return (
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
  );
}
