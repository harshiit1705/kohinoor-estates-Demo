import { useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "../store/AppStore";
import PropertyCard from "./PropertyCard";

const filters = ["All", "Apartment", "Villa", "Penthouse", "Independent House", "Farmhouse"];

export default function FeaturedProperties() {
  const { properties } = useAppStore();
  const [active, setActive] = useState("All");

  const visible = properties.filter((p) => p.listingStatus !== "Archived" && p.listingStatus !== "Draft");
  const filtered = active === "All" ? visible : visible.filter((p) => p.type === active);

  return (
    <section id="properties" className="py-24 md:py-32 bg-sand">
      <div className="container-px max-w-8xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-8 h-px bg-royal-600" />
              Current Collection
            </div>
            <h2 className="section-heading">Featured Properties</h2>
          </div>
          <p className="text-ink/60 max-w-sm text-sm leading-relaxed">
            A working selection of what we currently represent. Most transactions
            close before a listing ever reaches the open market.
          </p>
        </div>

        <div className="flex gap-2 flex-wrap mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide border transition-colors focus-ring ${
                active === f
                  ? "bg-navy text-white border-navy"
                  : "bg-transparent text-navy/60 border-navy/15 hover:border-navy/40"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
