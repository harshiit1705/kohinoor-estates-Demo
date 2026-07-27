import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/919820014432"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 16 }}
      className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-premium flex items-center justify-center hover:scale-105 transition-transform focus-ring"
    >
      <FaWhatsapp size={22} />
    </motion.a>
  );
}
