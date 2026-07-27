import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HiOutlineArrowLeft,
  HiOutlineCalendarDays,
  HiOutlinePhone,
  HiOutlineChatBubbleLeftRight,
  HiSparkles,
  HiOutlineMapPin,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import BackToTop from "../components/BackToTop";
import AIConcierge from "../components/AIConcierge";
import agents from "../data/agents";
import { useAppStore } from "../store/AppStore";

const specRows = (p) => [
  { label: "Bedrooms", value: p.beds },
  { label: "Bathrooms", value: p.baths },
  { label: "Area", value: `${p.sqft?.toLocaleString()} sqft` },
  { label: "Type", value: p.type },
  { label: "Purpose", value: p.purpose || "Buy" },
  { label: "RERA No.", value: p.rera || "—" },
];

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, addAppointment } = useAppStore();
  const property = properties.find((p) => p.id === id);
  const [visitBooked, setVisitBooked] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const agent = agents[0];

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-32">
          <h1 className="font-display text-3xl text-navy mb-3">Property not found</h1>
          <p className="text-ink/60 mb-8">This listing may have been sold or removed.</p>
          <Link to="/" className="btn-primary">
            <HiOutlineArrowLeft /> Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const images = property.images?.length ? property.images : [property.image];

  const bookVisit = () => {
    addAppointment({
      leadName: "Website Visitor",
      phone: "",
      property: property.title,
      propertyId: property.id,
      date: "",
      time: "",
    });
    setVisitBooked(true);
  };

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      <section className="pt-32 pb-16 bg-sand">
        <div className="container-px max-w-8xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-navy/60 hover:text-navy text-sm mb-6 transition-colors focus-ring rounded"
          >
            <HiOutlineArrowLeft /> Back
          </button>

          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl overflow-hidden shadow-premium h-[420px] mb-3"
              >
                <img
                  src={images[activeImage]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {images.length > 1 && (
                <div className="flex gap-3 mb-8">
                  {images.map((img, i) => (
                    <button
                      key={img + i}
                      onClick={() => setActiveImage(i)}
                      className={`w-20 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${
                        activeImage === i ? "border-royal-500" : "border-transparent"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 text-ink/50 text-sm mb-2">
                    <HiOutlineMapPin /> {property.location}
                  </div>
                  <h1 className="font-display text-3xl md:text-4xl text-navy tracking-tight">
                    {property.title}
                  </h1>
                </div>
                <div className="font-mono text-2xl text-royal-600">{property.priceLabel}</div>
              </div>

              {property.aiBadge && (
                <span className="inline-flex items-center gap-1 bg-gradient-to-r from-royal-600 to-royal-500 text-white text-[11px] font-medium tracking-wide px-3 py-1 rounded-full shadow-soft mt-3">
                  <HiSparkles size={12} />
                  {property.aiBadge}
                </span>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 mb-10">
                {specRows(property).map((s) => (
                  <div key={s.label} className="bg-white rounded-xl shadow-soft p-4">
                    <div className="text-ink/40 text-[11px] font-mono uppercase tracking-wide mb-1">
                      {s.label}
                    </div>
                    <div className="text-navy text-sm font-medium">{s.value}</div>
                  </div>
                ))}
              </div>

              <h2 className="font-display text-xl text-navy mb-3">About this property</h2>
              <p className="text-ink/70 leading-relaxed mb-10">{property.description}</p>
            </div>

            <div className="lg:sticky lg:top-28 h-fit space-y-6">
              <div className="bg-white rounded-2xl shadow-premium p-6">
                <div className="flex items-center gap-3 mb-5">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-navy text-sm font-medium">{agent.name}</div>
                    <div className="text-ink/50 text-xs">{agent.role}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {visitBooked ? (
                    <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm rounded-xl px-4 py-3">
                      <HiOutlineCheckCircle className="text-lg shrink-0" />
                      Visit requested — we'll confirm on WhatsApp shortly.
                    </div>
                  ) : (
                    <button onClick={bookVisit} className="btn-primary w-full !py-3">
                      <HiOutlineCalendarDays />
                      Book Site Visit
                    </button>
                  )}
                  <a href="#contact-dealer" className="btn-secondary w-full !py-3">
                    Contact Dealer
                  </a>
                  <a href={`tel:${agent.phone.replace(/\s+/g, "")}`} className="btn-secondary w-full !py-3">
                    <HiOutlinePhone />
                    Call Dealer
                  </a>
                  <a
                    href={`https://wa.me/919820014432?text=${encodeURIComponent(
                      `Hi, I'm interested in ${property.title} (${property.id}) — ${property.priceLabel}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full !py-3 !border-emerald-500/30 hover:!bg-emerald-500 hover:!border-emerald-500"
                  >
                    <FaWhatsapp className="text-base" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-navy rounded-2xl p-6 text-center">
                <HiSparkles className="text-royal-300 text-2xl mx-auto mb-3" />
                <div className="text-white text-sm font-medium mb-1">Have a question?</div>
                <p className="text-white/50 text-xs mb-4 leading-relaxed">
                  Ask Kohinoor AI anything about this property — pricing,
                  neighborhood, or availability.
                </p>
                <span className="text-royal-300 text-xs font-mono">
                  Use the chat bubble in the corner →
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <AIConcierge />
    </div>
  );
}
