import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

export default function CTASection() {
  return (
    <section className="py-24 md:py-28 bg-royal-600 relative overflow-hidden">
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -left-24 -bottom-24 w-96 h-96 rounded-full bg-navy/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative container-px max-w-4xl mx-auto text-center"
      >
        <h2 className="font-display text-4xl md:text-5xl text-white tracking-tight mb-6">
          Your dream home is
          <br />
          one message away.
        </h2>
        <p className="text-white/80 max-w-lg mx-auto mb-10 leading-relaxed">
          Tell Kohinoor AI what you're looking for and get matched
          instantly — no forms to chase, no waiting for a callback.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#contact" className="btn-ghost-light !bg-white !text-royal-600 hover:!bg-navy hover:!text-white !border-white">
            Find My Home
            <HiOutlineArrowRight />
          </a>
          <a
            href="https://wa.me/919820014432"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-light"
          >
            <HiOutlineChatBubbleLeftRight />
            Message on WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}
