import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { value: 19, suffix: "", label: "Years in Business" },
  { value: 640, suffix: "+", label: "Properties Sold" },
  { value: 2100, suffix: "+", label: "Clients Served" },
  { value: 7, suffix: "", label: "Cities Covered" },
];

export default function AboutCompany() {
  return (
    <section id="about" className="py-24 md:py-32 bg-navy overflow-hidden">
      <div className="container-px max-w-8xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden shadow-premium">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop"
              alt="Kohinoor Estates advisory team meeting"
              className="w-full h-[520px] object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 md:-right-10 bg-white rounded-2xl shadow-premium p-6 w-56">
            <div className="font-display text-3xl text-navy">4.9<span className="text-royal-600">/5</span></div>
            <div className="text-ink/50 text-xs mt-1">Average client rating across 380 closings</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="eyebrow mb-4 text-royal-300">
            <span className="w-8 h-px bg-royal-300" />
            About the Firm
          </div>
          <h2 className="section-heading text-white mb-6">
            Founded by two agents who got tired of the churn.
          </h2>
          <p className="text-white/60 leading-relaxed mb-6">
            Kohinoor Estates started in 2010 with a single listing in
            Bengaluru and a rule that still holds: no advisor carries more
            than eight active clients at once. That constraint is the reason
            our average listing sells in nineteen days against a city
            average of fifty-one.
          </p>
          <p className="text-white/60 leading-relaxed mb-10">
            Today the firm operates across seven Indian cities with a
            deliberately small roster of RERA-registered advisors, each
            specializing in a distinct property type rather than a single
            pincode.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/15 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-2xl text-white">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="text-white/50 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
