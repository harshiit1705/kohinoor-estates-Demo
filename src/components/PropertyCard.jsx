import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHeart, HiHeart, HiOutlineArrowUpRight, HiSparkles } from "react-icons/hi2";

export default function PropertyCard({ property, index }) {
  const [favorited, setFavorited] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-premium transition-shadow duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-4 left-4 flex flex-col items-start gap-1.5">
          <span className="bg-white/90 backdrop-blur-sm text-navy text-[11px] font-mono tracking-wide uppercase px-3 py-1.5 rounded-full">
            {property.tag}
          </span>
          {property.aiBadge && (
            <span className="flex items-center gap-1 bg-gradient-to-r from-royal-600 to-royal-500 text-white text-[10px] font-medium tracking-wide px-3 py-1 rounded-full shadow-soft">
              <HiSparkles className="text-royal-100" size={11} />
              {property.aiBadge}
            </span>
          )}
        </div>

        <button
          onClick={() => setFavorited((f) => !f)}
          aria-label="Save property"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-navy hover:bg-white transition-colors focus-ring"
        >
          {favorited ? <HiHeart className="text-royal-500" /> : <HiOutlineHeart />}
        </button>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
          <Link to={`/property/${property.id}`} className="btn-ghost-light !py-2 !px-4 !text-xs">
            View Details
            <HiOutlineArrowUpRight />
          </Link>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h3 className="font-display text-xl text-navy leading-tight">
            <Link to={`/property/${property.id}`} className="hover:text-royal-600 transition-colors focus-ring rounded">
              {property.title}
            </Link>
          </h3>
          <span className="font-mono text-royal-600 text-sm shrink-0 pt-0.5">{property.priceLabel}</span>
        </div>
        <p className="text-ink/60 text-sm mb-4">{property.location}</p>

        {/* Signature ledger-style data line */}
        <div className="font-mono text-[11px] tracking-wide text-navy/70 border-t border-navy/10 pt-3 flex items-center gap-x-3 gap-y-1 flex-wrap">
          <span>{property.beds} BD</span>
          <span className="text-navy/20">/</span>
          <span>{property.baths} BA</span>
          <span className="text-navy/20">/</span>
          <span>{property.sqft.toLocaleString()} SQFT</span>
          <span className="text-navy/20">/</span>
          <span className="text-royal-600">{property.id}</span>
        </div>
      </div>
    </motion.article>
  );
}
