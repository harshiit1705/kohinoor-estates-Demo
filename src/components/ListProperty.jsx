import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineBanknotes,
  HiOutlineCamera,
} from "react-icons/hi2";
import { useAppStore } from "../store/AppStore";

const benefits = [
  {
    icon: HiOutlineSparkles,
    title: "Matched to serious buyers",
    description: "Your listing reaches buyers our AI has already qualified — not random browsers.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "RERA & legal support included",
    description: "Our team handles the registration and paperwork checks on your side too.",
  },
  {
    icon: HiOutlineCamera,
    title: "Professional presentation",
    description: "Photography, floor plans, and pricing guidance from a dedicated advisor.",
  },
  {
    icon: HiOutlineBanknotes,
    title: "No upfront fees",
    description: "We only earn when your property sells — no listing charges either way.",
  },
];

export default function ListProperty() {
  const { addSellerEnquiry } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: "",
    location: "",
    price: "",
    bhk: "",
    details: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addSellerEnquiry({
      name: form.name,
      phone: form.phone,
      email: form.email,
      propertyType: form.type,
      city: form.location,
      expectedPrice: form.price,
      bhk: form.bhk,
      description: form.details,
      purpose: "Sell",
      source: "Homepage Listing Form",
    });
    setSubmitted(true);
  };

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section id="list-property" className="py-24 md:py-32 bg-sand">
      <div className="container-px max-w-8xl mx-auto">
        <div className="eyebrow mb-4">
          <span className="w-8 h-px bg-royal-600" />
          For Property Owners
        </div>
        <h2 className="section-heading mb-4">List Your Property With Us</h2>
        <p className="text-ink/60 max-w-xl mb-16 leading-relaxed">
          Tell us about your property and a Kohinoor advisor will get back
          to you on WhatsApp to confirm the details and next steps.
        </p>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-soft p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full min-h-[380px] flex flex-col items-center justify-center text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5"
                >
                  <HiOutlineCheckCircle className="text-4xl text-emerald-500" />
                </motion.div>
                <h3 className="font-display text-2xl text-navy mb-2">Listing Received!</h3>
                <p className="text-ink/60 text-sm max-w-xs mb-6">
                  An advisor will review your property details and reach
                  out on WhatsApp to schedule photography and confirm pricing.
                </p>
                <div className="flex items-center gap-2 bg-sand rounded-full px-4 py-2">
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-emerald-500"
                  />
                  <span className="font-mono text-xs text-navy">
                    We typically respond within a few hours
                  </span>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Full Name</span>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Aditya Kapoor"
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Phone</span>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="+91 98765 43210"
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="text-xs text-ink/50 font-medium mb-2 block">Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="aditya@email.com"
                    className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                  />
                </label>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Property Type</span>
                    <select
                      required
                      value={form.type}
                      onChange={update("type")}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
                    >
                      <option value="">Select type</option>
                      <option>Apartment</option>
                      <option>Villa</option>
                      <option>Penthouse</option>
                      <option>Independent House</option>
                      <option>Farmhouse</option>
                      <option>Plot / Land</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Bedrooms (BHK)</span>
                    <select
                      value={form.bhk}
                      onChange={update("bhk")}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
                    >
                      <option value="">Select BHK</option>
                      <option>1 BHK</option>
                      <option>2 BHK</option>
                      <option>3 BHK</option>
                      <option>4 BHK</option>
                      <option>5+ BHK</option>
                    </select>
                  </label>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Location</span>
                    <input
                      required
                      type="text"
                      value={form.location}
                      onChange={update("location")}
                      placeholder="Whitefield, Bengaluru"
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Expected Price</span>
                    <input
                      type="text"
                      value={form.price}
                      onChange={update("price")}
                      placeholder="₹1.5 Cr"
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="text-xs text-ink/50 font-medium mb-2 block">Additional Details</span>
                  <textarea
                    rows={3}
                    value={form.details}
                    onChange={update("details")}
                    placeholder="Size, age of property, amenities, or anything else worth knowing."
                    className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring resize-none"
                  />
                </label>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Submit My Listing
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white rounded-2xl shadow-soft p-8 grid sm:grid-cols-2 gap-6">
              {benefits.map((b) => (
                <div key={b.title} className="flex gap-3">
                  <b.icon className="text-royal-600 text-xl shrink-0 mt-0.5" />
                  <div>
                    <div className="text-navy text-sm font-medium mb-1">{b.title}</div>
                    <div className="text-ink/60 text-sm leading-relaxed">{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden shadow-soft relative h-48">
              <img
                src="https://images.unsplash.com/photo-1580892138193-0781eef7caf2?q=80&w=1200&auto=format&fit=crop"
                alt="A well-presented property listed with Kohinoor Estates"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-navy/30 flex items-end p-5">
                <span className="text-white text-sm font-medium">
                  Join 640+ properties sold through Kohinoor Estates
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
