import { motion } from "framer-motion";
import {
  HiOutlineSparkles,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCalendarDays,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
} from "react-icons/hi2";

const features = [
  {
    icon: HiOutlineSparkles,
    title: "Personalized Matching",
    points: [
      "Recommendations based on your exact budget and needs",
      "Learns what you like as you browse",
      "Ranked by fit, not just what's newest",
      "Updated the moment a new match appears",
    ],
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: "Instant WhatsApp Assistant",
    points: [
      "Ask anything, get a reply in under 10 seconds",
      "No hold music, no waiting on a callback",
      "Photos, floor plans, and pricing on request",
      "Available in multiple languages",
    ],
  },
  {
    icon: HiOutlineCalendarDays,
    title: "One-Tap Site Visits",
    points: [
      "Book a tour without a single phone call",
      "Pick a time that actually suits you",
      "Automatic reminders so you never forget",
      "Reschedule instantly if plans change",
    ],
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Verified & Transparent",
    points: [
      "Every listing RERA registered and title-checked",
      "No hidden fees or surprise brokerage",
      "Real photos and real pricing, always",
    ],
  },
  {
    icon: HiOutlineUserGroup,
    title: "A Real Advisor, When You Need One",
    points: [
      "AI handles the fast stuff, day or night",
      "A specialist steps in for negotiation and paperwork",
      "One dedicated advisor assigned to you",
    ],
  },
];

export default function AIFeatures() {
  return (
    <section className="py-24 md:py-32 bg-sand">
      <div className="container-px max-w-8xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-8 h-px bg-royal-600" />
              Made For You
            </div>
            <h2 className="section-heading">Help, the Moment You Need It</h2>
          </div>
          <p className="text-ink/60 max-w-sm text-sm leading-relaxed">
            Whether it's 9am on a Tuesday or 2am on a Sunday, you get the
            same fast, honest answers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className={`group relative bg-white rounded-2xl p-7 shadow-soft hover:shadow-premium transition-all duration-500 hover:-translate-y-1 ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mb-6 group-hover:bg-royal-600 transition-colors duration-500">
                <feature.icon className="text-royal-300 group-hover:text-white text-xl transition-colors duration-500" />
              </div>
              <h3 className="font-display text-xl text-navy mb-4">{feature.title}</h3>
              <ul className="space-y-2.5">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-ink/60">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-royal-500 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
