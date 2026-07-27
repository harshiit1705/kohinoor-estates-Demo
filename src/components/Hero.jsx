import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlineSparkles } from "react-icons/hi2";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { value: 8, suffix: " Sec", label: "Avg. AI Response Time" },
  { value: 2480, suffix: "+", label: "Buyers Helped" },
  { value: 620, suffix: "+", label: "Site Visits Booked" },
  { value: 98, suffix: "%", label: "Buyer Satisfaction" },
];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1710582308582-55cc0c461c4e?q=80&w=2400&auto=format&fit=crop"
          alt="Mumbai skyline at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-transparent" />
      </div>

      <div className="relative container-px max-w-8xl mx-auto pt-40 pb-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <div className="eyebrow text-royal-300">
            <span className="w-8 h-px bg-royal-300" />
            Kohinoor Estates · Private Real Estate Advisory
          </div>
          <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono tracking-wide px-3 py-1.5 rounded-full">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
            />
            <HiOutlineSparkles className="text-royal-300" />
            Your AI Home Advisor · Online Now
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-end">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-white text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
          >
            Find a home that
            <br />
            <span className="italic font-normal text-royal-300">actually fits</span> you,
            <br />
            without the search.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:pl-8 lg:border-l border-white/20"
          >
            <ul className="text-white/70 text-base leading-relaxed mb-8 space-y-2.5">
              <li className="flex items-start gap-2.5">
                <span className="text-royal-300 mt-1.5 w-1.5 h-1.5 rounded-full bg-royal-300 shrink-0" />
                Get matched to homes in your budget, instantly.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-royal-300 mt-1.5 w-1.5 h-1.5 rounded-full bg-royal-300 shrink-0" />
                Ask questions anytime and get real answers.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-royal-300 mt-1.5 w-1.5 h-1.5 rounded-full bg-royal-300 shrink-0" />
                Keep the conversation going on WhatsApp.
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-royal-300 mt-1.5 w-1.5 h-1.5 rounded-full bg-royal-300 shrink-0" />
                Book a site visit in one tap, no phone tag.
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Find My Home
                <HiOutlineArrowRight />
              </a>
              <a href="#how-it-works" className="btn-ghost-light">
                See How It Works
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-mono text-2xl md:text-3xl text-white tracking-tight">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="text-white/50 text-xs mt-1 tracking-wide">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
