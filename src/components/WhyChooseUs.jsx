import { motion } from "framer-motion";
import {
  HiOutlineShieldCheck,
  HiOutlineDocumentCheck,
  HiOutlineScale,
  HiOutlineBolt,
  HiOutlineChartBar,
} from "react-icons/hi2";

const reasons = [
  {
    icon: HiOutlineShieldCheck,
    title: "Vetted Agents",
    description:
      "Every advisor carries a minimum of eight years in their specialty market before joining the firm.",
  },
  {
    icon: HiOutlineDocumentCheck,
    title: "RERA Verified Listings",
    description:
      "RERA registration, title, and encumbrance certificate are checked before a property is shown, not after a token is paid.",
  },
  {
    icon: HiOutlineScale,
    title: "In-House Legal Review",
    description:
      "A property lawyer reviews the sale agreement and handles registration on our side of the table at no extra cost to you.",
  },
  {
    icon: HiOutlineBolt,
    title: "Same-Day Response",
    description:
      "Site visits requested before noon are confirmed the same day, in nearly all of our markets.",
  },
  {
    icon: HiOutlineChartBar,
    title: "Investment-Grade Advice",
    description:
      "We model appreciation, rental yield, and exit liquidity before we recommend any offer price.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-white">
      <div className="container-px max-w-8xl mx-auto">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-8 h-px bg-royal-600" />
              Why Kohinoor Estates
            </div>
            <h2 className="section-heading mb-6">
              We work for <span className="italic">one side</span> of the table.
            </h2>
            <p className="text-ink/60 leading-relaxed max-w-md">
              We never represent both the buyer and seller on the same
              transaction. It costs us listings occasionally. It has never
              cost a client our full attention.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-t border-navy/10 pt-5"
              >
                <r.icon className="text-royal-600 text-2xl mb-4" />
                <h3 className="font-display text-lg text-navy mb-2">{r.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">{r.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
