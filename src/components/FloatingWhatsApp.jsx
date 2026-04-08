import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { WA_DEFAULT } from "../constants/site";

export default function FloatingWhatsApp() {
  const [pulseWA, setPulseWA] = useState(false);

  useEffect(() => {
    const i = setInterval(() => {
      setPulseWA(true);
      setTimeout(() => setPulseWA(false), 1500);
    }, 4000);
    return () => clearInterval(i);
  }, []);

  return (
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
  );
}
