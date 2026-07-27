import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMapPin, HiOutlineBanknotes, HiOutlineHomeModern, HiOutlineMagnifyingGlass, HiSparkles } from "react-icons/hi2";

export default function PropertySearch() {
  const [form, setForm] = useState({
    location: "",
    budget: "Any Budget",
    type: "Any Type",
    beds: "Any",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section className="relative -mt-20 z-10">
      <div className="container-px max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-premium p-6 md:p-8"
        >
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid md:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] gap-4 items-end"
          >
            <label className="block">
              <span className="text-xs text-ink/50 font-medium mb-2 flex items-center gap-1.5">
                <HiOutlineMapPin className="text-royal-600" /> Location
              </span>
              <input
                type="text"
                placeholder="City, locality, or pincode"
                value={form.location}
                onChange={update("location")}
                className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy placeholder:text-ink/30 focus:outline-none focus:border-royal-500 focus-ring"
              />
            </label>

            <label className="block">
              <span className="text-xs text-ink/50 font-medium mb-2 flex items-center gap-1.5">
                <HiOutlineBanknotes className="text-royal-600" /> Budget
              </span>
              <select
                value={form.budget}
                onChange={update("budget")}
                className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
              >
                <option>Any Budget</option>
                <option>Under ₹50 L</option>
                <option>₹50 L – ₹1 Cr</option>
                <option>₹1 Cr – ₹5 Cr</option>
                <option>₹5 Cr+</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs text-ink/50 font-medium mb-2 flex items-center gap-1.5">
                <HiOutlineHomeModern className="text-royal-600" /> Property Type
              </span>
              <select
                value={form.type}
                onChange={update("type")}
                className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
              >
                <option>Any Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Penthouse</option>
                <option>Independent House</option>
                <option>Farmhouse</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs text-ink/50 font-medium mb-2 block">Bedrooms</span>
              <select
                value={form.beds}
                onChange={update("beds")}
                className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
              >
                <option>Any</option>
                <option>2+</option>
                <option>3+</option>
                <option>4+</option>
                <option>5+</option>
              </select>
            </label>

            <button type="submit" className="btn-primary h-fit !py-3">
              <HiOutlineMagnifyingGlass />
              Search
            </button>
          </form>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-xs text-navy/50 font-mono tracking-wide mt-4 flex items-center justify-center gap-2"
        >
          <HiSparkles className="text-royal-500" />
          Get instantly matched with homes that fit your exact needs.
        </motion.p>
      </div>
    </section>
  );
}
