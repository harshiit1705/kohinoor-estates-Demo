import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope, HiOutlineClock, HiOutlineCheckCircle } from "react-icons/hi2";
import { useAppStore } from "../store/AppStore";

const scoreFor = (timeline) => {
  if (timeline === "Immediate") return 90;
  if (timeline === "1 – 3 months") return 70;
  if (timeline === "3 – 6 months") return 45;
  return 25;
};

export default function Contact() {
  const { addLead } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    budget: "",
    type: "",
    location: "",
    timeline: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      phone: form.phone,
      budget: form.budget,
      interestedProperty: [form.type, form.location].filter(Boolean).join(" · "),
      leadScore: scoreFor(form.timeline),
      source: "Website Contact Form",
    });
    setSubmitted(true);
  };

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <section id="contact" className="py-24 md:py-32 bg-sand">
      <div className="container-px max-w-8xl mx-auto">
        <div className="eyebrow mb-4">
          <span className="w-8 h-px bg-royal-600" />
          Get Started
        </div>
        <h2 className="section-heading mb-4">Get Your Personalized Shortlist</h2>
        <p className="text-ink/60 max-w-xl mb-16 leading-relaxed">
          Answer a few quick questions and our AI will WhatsApp you homes
          matched to what you're actually looking for — no waiting, no spam.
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
                <h3 className="font-display text-2xl text-navy mb-2">Thank You!</h3>
                <p className="text-ink/60 text-sm max-w-xs mb-6">
                  We're finding your best matches right now. Check your
                  WhatsApp for a message from Kohinoor AI.
                </p>
                <div className="flex items-center gap-2 bg-sand rounded-full px-4 py-2">
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-emerald-500"
                  />
                  <span className="font-mono text-xs text-navy">
                    Estimated response time: under 30 seconds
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
                    required
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="aditya@email.com"
                    className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                  />
                </label>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Budget</span>
                    <select
                      value={form.budget}
                      onChange={update("budget")}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
                    >
                      <option value="">Select budget</option>
                      <option>Under ₹50 L</option>
                      <option>₹50 L – ₹1 Cr</option>
                      <option>₹1 Cr – ₹5 Cr</option>
                      <option>₹5 Cr+</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Property Type</span>
                    <select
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
                    </select>
                  </label>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Preferred Location</span>
                    <input
                      type="text"
                      value={form.location}
                      onChange={update("location")}
                      placeholder="Mumbai, Bengaluru, Goa..."
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-ink/50 font-medium mb-2 block">Timeline</span>
                    <select
                      value={form.timeline}
                      onChange={update("timeline")}
                      className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:border-royal-500 focus-ring bg-white"
                    >
                      <option value="">Select timeline</option>
                      <option>Immediate</option>
                      <option>1 – 3 months</option>
                      <option>3 – 6 months</option>
                      <option>Just exploring</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Get My Matches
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
            <div className="rounded-2xl overflow-hidden shadow-soft h-64 relative bg-navy-100">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop"
                alt="Map showing the Kohinoor Estates office location"
                className="w-full h-full object-cover grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-navy/20 flex items-center justify-center">
                <span className="bg-white text-navy text-xs font-mono px-4 py-2 rounded-full shadow-soft">
                  Bandra Kurla Complex, Mumbai
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-8 grid sm:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <HiOutlineMapPin className="text-royal-600 text-xl shrink-0 mt-0.5" />
                <div>
                  <div className="text-navy text-sm font-medium mb-1">Office</div>
                  <div className="text-ink/60 text-sm">14th Floor, One BKC<br />Bandra Kurla Complex, Mumbai 400051</div>
                </div>
              </div>
              <div className="flex gap-3">
                <HiOutlinePhone className="text-royal-600 text-xl shrink-0 mt-0.5" />
                <div>
                  <div className="text-navy text-sm font-medium mb-1">Phone</div>
                  <div className="text-ink/60 text-sm">+91 22 6120 4500</div>
                </div>
              </div>
              <div className="flex gap-3">
                <HiOutlineEnvelope className="text-royal-600 text-xl shrink-0 mt-0.5" />
                <div>
                  <div className="text-navy text-sm font-medium mb-1">Email</div>
                  <div className="text-ink/60 text-sm">hello@kohinoorestates.in</div>
                </div>
              </div>
              <div className="flex gap-3">
                <HiOutlineClock className="text-royal-600 text-xl shrink-0 mt-0.5" />
                <div>
                  <div className="text-navy text-sm font-medium mb-1">Hours</div>
                  <div className="text-ink/60 text-sm">Mon–Sat, 10:00am – 7:00pm IST</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
