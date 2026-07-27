import { motion } from "framer-motion";
import { HiSparkles, HiOutlineCheckCircle, HiOutlineCalendarDays, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

const highlights = [
  {
    icon: HiSparkles,
    title: "Personalized matches in seconds",
    description: "Tell it your budget and city once — it does the rest.",
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: "Real answers, day or night",
    description: "No scripts. Ask about a floor plan at midnight and get one.",
  },
  {
    icon: HiOutlineCalendarDays,
    title: "Visits booked in one tap",
    description: "Pick a slot, get a confirmation, show up. That's it.",
  },
];

export default function AISpotlight() {
  return (
    <section className="py-24 md:py-32 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative container-px max-w-8xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="eyebrow mb-4 text-royal-300">
            <span className="w-8 h-px bg-royal-300" />
            Meet Your Advisor
          </div>
          <h2 className="section-heading text-white mb-6">
            Kohinoor AI, working for you
          </h2>
          <p className="text-white/60 leading-relaxed mb-10 max-w-md">
            It's the first person you'll "meet" when you land here — and
            it's genuinely useful, not a chatbot reading you a script.
          </p>

          <div className="space-y-6">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <h.icon className="text-royal-300 text-lg" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm mb-1">{h.title}</div>
                  <div className="text-white/50 text-sm leading-relaxed">{h.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="rounded-[2rem] bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-premium overflow-hidden">
            <div className="bg-white/5 px-5 py-4 flex items-center gap-2.5 border-b border-white/10">
              <div className="w-8 h-8 rounded-full bg-royal-600 flex items-center justify-center">
                <HiSparkles className="text-white text-sm" />
              </div>
              <div>
                <div className="text-white text-sm font-medium leading-tight">Kohinoor AI</div>
                <div className="text-emerald-300 text-[11px] font-mono flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online now
                </div>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex justify-end"
              >
                <div className="bg-royal-600 text-white text-sm rounded-2xl rounded-br-sm px-4 py-2.5 max-w-[80%]">
                  Any 3 BHK villas in Goa under ₹6 Cr?
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex justify-start"
              >
                <div className="bg-white text-navy text-sm rounded-2xl rounded-bl-sm px-4 py-2.5 max-w-[85%] shadow-soft">
                  Yes — Assagao Courtyard Villa, ₹5.4 Cr, private pool. Want to see photos or book a visit?
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="flex justify-end"
              >
                <div className="bg-royal-600 text-white text-sm rounded-2xl rounded-br-sm px-4 py-2.5 max-w-[80%]">
                  Book a visit for Saturday
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.1 }}
                className="flex justify-start"
              >
                <div className="bg-white text-navy text-sm rounded-2xl rounded-bl-sm px-4 py-3 max-w-[85%] shadow-soft flex items-start gap-2">
                  <HiOutlineCheckCircle className="text-emerald-500 text-lg shrink-0 mt-0.5" />
                  <span>Done — Saturday, 11:00 AM. Sent a reminder to your WhatsApp 🎉</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
