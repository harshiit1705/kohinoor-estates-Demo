import { motion } from "framer-motion";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineSparkles,
  HiOutlineDevicePhoneMobile,
  HiOutlineCalendarDays,
  HiOutlineUserGroup,
  HiOutlineKey,
} from "react-icons/hi2";

const steps = [
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: "Tell us what you want",
    description: "Share your budget, city, and must-haves — takes less than a minute.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Get instant AI matches",
    description: "We rank listings that actually fit you, not just what's newest.",
  },
  {
    icon: HiOutlineDevicePhoneMobile,
    title: "Chat anytime on WhatsApp",
    description: "Ask about a floor plan, request photos, or just think out loud.",
  },
  {
    icon: HiOutlineCalendarDays,
    title: "Book a visit in one tap",
    description: "Pick a time that works — no calling around, no waiting on hold.",
  },
  {
    icon: HiOutlineUserGroup,
    title: "Meet your advisor",
    description: "A specialist steps in for the paperwork, RERA checks, and negotiation.",
  },
  {
    icon: HiOutlineKey,
    title: "Move into your new home",
    description: "From shortlist to keys, we stay with you the whole way.",
  },
];

export default function HowAIWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-navy relative overflow-hidden">
      <div className="absolute -left-32 top-1/3 w-96 h-96 rounded-full bg-royal-600/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 w-96 h-96 rounded-full bg-royal-600/10 blur-3xl" />

      <div className="relative container-px max-w-8xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="eyebrow justify-center mb-4 text-royal-300">
            <span className="w-8 h-px bg-royal-300" />
            Your Journey
          </div>
          <h2 className="section-heading text-white">How We Help You Find Home</h2>
          <p className="text-white/60 mt-5 leading-relaxed">
            No cold calls, no chasing brokers. Just answers when you want
            them and a real person when it matters.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[52px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <div className="relative z-10 w-[104px] h-[104px] lg:w-24 lg:h-24 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-md flex flex-col items-center justify-center gap-1 mb-5 shadow-premium">
                  <step.icon className="text-royal-300 text-2xl" />
                  <span className="font-mono text-[10px] text-white/40">STEP {i + 1}</span>
                </div>
                <h3 className="text-white font-medium text-sm mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed">{step.description}</p>

                {i < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className="hidden lg:flex absolute top-[52px] -right-2 translate-x-1/2 w-4 h-4 rounded-full bg-royal-500 items-center justify-center"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                      className="absolute inset-0 rounded-full bg-royal-400"
                    />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
