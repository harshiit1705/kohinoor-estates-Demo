import { motion } from "framer-motion";
import { HiOutlineArrowLongRight } from "react-icons/hi2";

const comparisons = [
  {
    situation: "Getting an answer",
    before: "Days of waiting on a callback",
    after: "Instant reply, any time of day",
  },
  {
    situation: "Finding the right home",
    before: "Endless scrolling through listings",
    after: "A short, AI-matched list built for you",
  },
  {
    situation: "Booking a visit",
    before: "Back-and-forth calls to find a slot",
    after: "Confirmed in one tap on WhatsApp",
  },
];

export default function CaseStudies() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-px max-w-8xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="eyebrow justify-center mb-4">
            <span className="w-8 h-px bg-royal-600" />
            The Difference
          </div>
          <h2 className="section-heading">Home Buying, Without the Wait</h2>
          <p className="text-ink/60 mt-5 leading-relaxed">
            This is what changes when your search is backed by AI instead
            of a call queue.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {comparisons.map((c, i) => (
            <motion.div
              key={c.situation}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="bg-sand rounded-2xl p-8 border border-navy/5"
            >
              <div className="text-navy font-display text-xl mb-6">{c.situation}</div>
              <div className="space-y-4">
                <div>
                  <div className="text-ink/40 text-xs mb-1">The old way</div>
                  <div className="text-ink/50 text-sm line-through decoration-1">{c.before}</div>
                </div>
                <HiOutlineArrowLongRight className="text-royal-500 text-xl rotate-90" />
                <div>
                  <div className="text-royal-600 text-xs mb-1">With Kohinoor AI</div>
                  <div className="text-navy text-sm font-medium">{c.after}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
