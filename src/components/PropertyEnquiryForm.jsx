import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineCheckCircle, HiOutlineCloudArrowUp, HiOutlineXMark } from "react-icons/hi2";
import { useAppStore } from "../store/AppStore";

export default function PropertyEnquiryForm({ purpose }) {
  const { addSellerEnquiry } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    type: "",
    price: "",
    address: "",
    description: "",
  });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onFiles = (e) => {
    const files = Array.from(e.target.files || []);
    const previews = files.map((f) => URL.createObjectURL(f));
    setImages((imgs) => [...imgs, ...previews].slice(0, 8));
  };

  const removeImage = (i) => setImages((imgs) => imgs.filter((_, idx) => idx !== i));

  const handleSubmit = (e) => {
    e.preventDefault();
    addSellerEnquiry({
      name: form.name,
      phone: form.phone,
      email: form.email,
      city: form.city,
      propertyType: form.type,
      purpose,
      expectedPrice: form.price,
      address: form.address,
      description: form.description,
      images,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl shadow-soft p-8 min-h-[420px] flex flex-col items-center justify-center text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
          className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5"
        >
          <HiOutlineCheckCircle className="text-4xl text-emerald-500" />
        </motion.div>
        <h3 className="font-display text-2xl text-navy mb-2">Thank you.</h3>
        <p className="text-ink/60 text-sm max-w-sm">
          Our property expert will review your enquiry and contact you
          shortly on WhatsApp.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-soft p-8 space-y-5">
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

      <div className="grid sm:grid-cols-2 gap-5">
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
        <label className="block">
          <span className="text-xs text-ink/50 font-medium mb-2 block">City</span>
          <input
            required
            type="text"
            value={form.city}
            onChange={update("city")}
            placeholder="Mumbai"
            className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
          />
        </label>
      </div>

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
          <span className="text-xs text-ink/50 font-medium mb-2 block">
            {purpose === "Rent" ? "Expected Monthly Rent" : "Expected Price"}
          </span>
          <input
            type="text"
            value={form.price}
            onChange={update("price")}
            placeholder={purpose === "Rent" ? "₹85,000 / month" : "₹1.5 Cr"}
            className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs text-ink/50 font-medium mb-2 block">Property Address</span>
        <input
          type="text"
          value={form.address}
          onChange={update("address")}
          placeholder="Building, street, locality"
          className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring"
        />
      </label>

      <label className="block">
        <span className="text-xs text-ink/50 font-medium mb-2 block">Description</span>
        <textarea
          rows={3}
          value={form.description}
          onChange={update("description")}
          placeholder="Size, age of property, amenities, or anything else worth knowing."
          className="w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring resize-none"
        />
      </label>

      <div>
        <span className="text-xs text-ink/50 font-medium mb-2 block">Property Images</span>
        <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-navy/15 rounded-xl px-4 py-8 text-center cursor-pointer hover:border-royal-400 transition-colors">
          <HiOutlineCloudArrowUp className="text-2xl text-navy/40" />
          <span className="text-xs text-ink/50">Drag & drop, or click to upload (up to 8 images)</span>
          <input type="file" accept="image/*" multiple onChange={onFiles} className="hidden" />
        </label>
        {images.length > 0 && (
          <div className="grid grid-cols-4 gap-2 mt-3">
            {images.map((src, i) => (
              <div key={src} className="relative rounded-lg overflow-hidden h-16">
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  aria-label="Remove image"
                  className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-navy/70 text-white flex items-center justify-center"
                >
                  <HiOutlineXMark size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Submit Enquiry
      </button>
    </form>
  );
}
