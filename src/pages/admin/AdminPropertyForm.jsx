import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineCheck,
  HiOutlineCloudArrowUp,
  HiOutlineXMark,
  HiOutlineStar,
  HiSparkles,
  HiOutlineClipboardDocument,
} from "react-icons/hi2";
import { useAppStore } from "../../store/AppStore";
import { generateListingCopy } from "../../lib/aiAssist";

const steps = [
  "Basic Info",
  "Location",
  "Pricing",
  "Specifications",
  "Amenities",
  "Media",
  "Description",
  "SEO",
];

const amenitiesList = [
  "Swimming Pool", "Gym", "Club House", "Lift", "Power Backup", "Garden",
  "Security", "Kids Play Area", "Parking", "Pet Friendly", "EV Charging", "WiFi", "CCTV",
];

const emptyForm = {
  title: "", type: "Apartment", purpose: "Buy", status: "Available",
  country: "India", state: "", city: "", area: "", address: "", pincode: "", mapsLink: "", lat: "", lng: "",
  price: "", expectedRent: "", maintenance: "", bookingAmount: "",
  bhk: "", bathrooms: "", balconies: "", carpetArea: "", builtupArea: "", floor: "", totalFloors: "",
  parking: "", facing: "", furnishing: "", propertyAge: "", possessionStatus: "",
  amenities: [],
  images: [], coverImage: 0, videoUrl: "", virtualTourUrl: "",
  description: "", nearbySchools: "", nearbyHospitals: "", metro: "", mall: "", connectivity: "",
  metaTitle: "", metaDescription: "", keywords: "", slug: "",
};

function toFormFromProperty(p) {
  const [area, ...rest] = (p.location || "").split(",");
  return {
    ...emptyForm,
    title: p.title || "",
    type: p.type || "Apartment",
    purpose: p.purpose || "Buy",
    status: p.listingStatus || "Available",
    city: rest.join(",").trim() || "",
    area: area?.trim() || "",
    address: p.location || "",
    price: p.priceLabel || "",
    bhk: p.beds || "",
    bathrooms: p.baths || "",
    carpetArea: p.sqft || "",
    images: p.images || (p.image ? [p.image] : []),
    description: p.description || "",
    amenities: p.amenities || [],
  };
}

export default function AdminPropertyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { properties, addProperty, updateProperty } = useAppStore();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [aiOutput, setAiOutput] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const existing = properties.find((p) => p.id === id);
      if (existing) setForm(toFormFromProperty(existing));
    }
  }, [id, isEdit, properties]);

  const set = (key) => (e) => {
    const value = e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const toggleAmenity = (name) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(name)
        ? f.amenities.filter((a) => a !== name)
        : [...f.amenities, name],
    }));
  };

  const onFiles = (e) => {
    const files = Array.from(e.target.files || []);
    const previews = files.map((f) => URL.createObjectURL(f));
    setForm((f) => ({ ...f, images: [...f.images, ...previews].slice(0, 12) }));
  };

  const removeImage = (i) => {
    setForm((f) => {
      const images = f.images.filter((_, idx) => idx !== i);
      const coverImage = f.coverImage >= images.length ? 0 : f.coverImage;
      return { ...f, images, coverImage };
    });
  };

  const moveImage = (i, dir) => {
    setForm((f) => {
      const images = [...f.images];
      const j = i + dir;
      if (j < 0 || j >= images.length) return f;
      [images[i], images[j]] = [images[j], images[i]];
      return { ...f, images };
    });
  };

  const runAiAssist = () => {
    setAiLoading(true);
    setTimeout(() => {
      const result = generateListingCopy({
        title: form.title || "This property",
        type: form.type,
        purpose: form.purpose,
        city: form.city,
        area: form.area,
        bhk: form.bhk ? `${form.bhk} BHK` : "",
        price: form.price,
        amenities: form.amenities,
      });
      setAiOutput(result);
      setForm((f) => ({
        ...f,
        description: f.description || result.description,
        metaDescription: f.metaDescription || result.seoDescription,
      }));
      setAiLoading(false);
    }, 900);
  };

  const copyToClipboard = (text) => {
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
  };

  const buildPropertyPayload = (listingStatus) => {
    const location = [form.area, form.city].filter(Boolean).join(", ") || form.address;
    return {
      title: form.title || "Untitled Property",
      type: form.type,
      purpose: form.purpose,
      listingStatus,
      location,
      address: form.address,
      pincode: form.pincode,
      mapsLink: form.mapsLink,
      price: Number(String(form.price).replace(/[^\d]/g, "")) || 0,
      priceLabel: form.price || "Price on request",
      expectedRent: form.expectedRent,
      maintenance: form.maintenance,
      bookingAmount: form.bookingAmount,
      beds: Number(form.bhk) || 0,
      baths: Number(form.bathrooms) || 0,
      sqft: Number(form.carpetArea || form.builtupArea) || 0,
      floor: form.floor,
      totalFloors: form.totalFloors,
      parking: form.parking,
      facing: form.facing,
      furnishing: form.furnishing,
      propertyAge: form.propertyAge,
      possessionStatus: form.possessionStatus,
      amenities: form.amenities,
      images: form.images,
      image: form.images[form.coverImage] || form.images[0] || "https://images.unsplash.com/photo-1580892138193-0781eef7caf2?q=80&w=1600&auto=format&fit=crop",
      videoUrl: form.videoUrl,
      virtualTourUrl: form.virtualTourUrl,
      description: form.description,
      nearbySchools: form.nearbySchools,
      nearbyHospitals: form.nearbyHospitals,
      metro: form.metro,
      mall: form.mall,
      connectivity: form.connectivity,
      metaTitle: form.metaTitle,
      metaDescription: form.metaDescription,
      keywords: form.keywords,
      slug: form.slug,
      tag: listingStatus === "Featured" ? "Featured" : "New Listing",
    };
  };

  const handleSave = (listingStatus) => {
    const payload = buildPropertyPayload(listingStatus);
    if (isEdit) {
      updateProperty(id, payload);
    } else {
      addProperty(payload);
    }
    navigate("/admin/properties");
  };

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const inputClass =
    "w-full border border-navy/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-royal-500 focus-ring bg-white";
  const labelClass = "text-xs text-ink/50 font-medium mb-2 block";

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link to="/admin/properties" className="inline-flex items-center gap-2 text-navy/50 hover:text-navy text-sm mb-3 transition-colors">
            <HiOutlineArrowLeft /> Back to Properties
          </Link>
          <h1 className="font-display text-3xl text-navy">
            {isEdit ? "Edit Property" : "Add Property"}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2">
        {steps.map((label, i) => (
          <button
            key={label}
            onClick={() => setStep(i)}
            className={`flex items-center gap-2 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              i === step
                ? "bg-navy text-white"
                : i < step
                ? "bg-royal-50 text-royal-600"
                : "bg-white text-ink/40 border border-navy/10"
            }`}
          >
            {i < step ? <HiOutlineCheck size={12} /> : <span className="font-mono">{i + 1}</span>}
            {label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-soft p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <div className="space-y-5">
                <label className="block">
                  <span className={labelClass}>Property Title</span>
                  <input className={inputClass} value={form.title} onChange={set("title")} placeholder="The Altamount Residence" />
                </label>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>Property Type</span>
                    <select className={inputClass} value={form.type} onChange={set("type")}>
                      {["Apartment", "Villa", "Plot", "Commercial", "Office", "Shop"].map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className={labelClass}>Purpose</span>
                    <select className={inputClass} value={form.purpose} onChange={set("purpose")}>
                      <option value="Buy">Buy</option>
                      <option value="Rent">Rent</option>
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className={labelClass}>Status</span>
                  <div className="flex flex-wrap gap-2">
                    {["Available", "Sold", "Rented", "Featured", "Draft"].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => set("status")(s)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                          form.status === s ? "bg-navy text-white border-navy" : "bg-white text-navy/60 border-navy/15"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </label>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>Country</span>
                    <input className={inputClass} value={form.country} onChange={set("country")} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>State</span>
                    <input className={inputClass} value={form.state} onChange={set("state")} placeholder="Maharashtra" />
                  </label>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>City</span>
                    <input className={inputClass} value={form.city} onChange={set("city")} placeholder="Mumbai" />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Area / Locality</span>
                    <input className={inputClass} value={form.area} onChange={set("area")} placeholder="Bandra West" />
                  </label>
                </div>
                <label className="block">
                  <span className={labelClass}>Address</span>
                  <input className={inputClass} value={form.address} onChange={set("address")} />
                </label>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>Pincode</span>
                    <input className={inputClass} value={form.pincode} onChange={set("pincode")} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Google Maps Link</span>
                    <input className={inputClass} value={form.mapsLink} onChange={set("mapsLink")} placeholder="https://maps.google.com/..." />
                  </label>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>Latitude</span>
                    <input className={inputClass} value={form.lat} onChange={set("lat")} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Longitude</span>
                    <input className={inputClass} value={form.lng} onChange={set("lng")} />
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className={labelClass}>Price</span>
                  <input className={inputClass} value={form.price} onChange={set("price")} placeholder="₹4.2 Cr" />
                </label>
                <label className="block">
                  <span className={labelClass}>Expected Rent</span>
                  <input className={inputClass} value={form.expectedRent} onChange={set("expectedRent")} placeholder="₹85,000 / month" />
                </label>
                <label className="block">
                  <span className={labelClass}>Maintenance</span>
                  <input className={inputClass} value={form.maintenance} onChange={set("maintenance")} placeholder="₹8,000 / month" />
                </label>
                <label className="block">
                  <span className={labelClass}>Booking Amount</span>
                  <input className={inputClass} value={form.bookingAmount} onChange={set("bookingAmount")} placeholder="₹5,00,000" />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className={labelClass}>BHK</span>
                  <input type="number" className={inputClass} value={form.bhk} onChange={set("bhk")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Bathrooms</span>
                  <input type="number" className={inputClass} value={form.bathrooms} onChange={set("bathrooms")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Balconies</span>
                  <input type="number" className={inputClass} value={form.balconies} onChange={set("balconies")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Carpet Area (sqft)</span>
                  <input type="number" className={inputClass} value={form.carpetArea} onChange={set("carpetArea")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Built-up Area (sqft)</span>
                  <input type="number" className={inputClass} value={form.builtupArea} onChange={set("builtupArea")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Floor</span>
                  <input className={inputClass} value={form.floor} onChange={set("floor")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Total Floors</span>
                  <input className={inputClass} value={form.totalFloors} onChange={set("totalFloors")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Parking</span>
                  <input className={inputClass} value={form.parking} onChange={set("parking")} placeholder="2 Covered" />
                </label>
                <label className="block">
                  <span className={labelClass}>Facing</span>
                  <select className={inputClass} value={form.facing} onChange={set("facing")}>
                    <option value="">Select</option>
                    {["North", "South", "East", "West", "North-East", "North-West", "South-East", "South-West"].map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className={labelClass}>Furnishing</span>
                  <select className={inputClass} value={form.furnishing} onChange={set("furnishing")}>
                    <option value="">Select</option>
                    <option>Unfurnished</option>
                    <option>Semi-Furnished</option>
                    <option>Fully Furnished</option>
                  </select>
                </label>
                <label className="block">
                  <span className={labelClass}>Property Age</span>
                  <input className={inputClass} value={form.propertyAge} onChange={set("propertyAge")} placeholder="2 years" />
                </label>
                <label className="block">
                  <span className={labelClass}>Possession Status</span>
                  <select className={inputClass} value={form.possessionStatus} onChange={set("possessionStatus")}>
                    <option value="">Select</option>
                    <option>Ready to Move</option>
                    <option>Under Construction</option>
                  </select>
                </label>
              </div>
            )}

            {step === 4 && (
              <div className="grid sm:grid-cols-3 gap-3">
                {amenitiesList.map((a) => {
                  const active = form.amenities.includes(a);
                  return (
                    <button
                      type="button"
                      key={a}
                      onClick={() => toggleAmenity(a)}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm text-left transition-colors ${
                        active ? "bg-royal-50 border-royal-400 text-royal-700" : "bg-white border-navy/10 text-navy/60 hover:border-navy/25"
                      }`}
                    >
                      <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${active ? "bg-royal-600 border-royal-600" : "border-navy/25"}`}>
                        {active && <HiOutlineCheck className="text-white" size={11} />}
                      </span>
                      {a}
                    </button>
                  );
                })}
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <span className={labelClass}>Property Images</span>
                  <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-navy/15 rounded-xl px-4 py-10 text-center cursor-pointer hover:border-royal-400 transition-colors">
                    <HiOutlineCloudArrowUp className="text-2xl text-navy/40" />
                    <span className="text-xs text-ink/50">Drag & drop, or click to upload (up to 12 images)</span>
                    <input type="file" accept="image/*" multiple onChange={onFiles} className="hidden" />
                  </label>
                </div>

                {form.images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {form.images.map((src, i) => (
                      <div key={src + i} className="relative rounded-xl overflow-hidden h-24 group">
                        <img src={src} alt="" className="w-full h-full object-cover" />
                        {form.coverImage === i && (
                          <span className="absolute top-1 left-1 bg-royal-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded">
                            COVER
                          </span>
                        )}
                        <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/50 transition-colors flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                          <button type="button" onClick={() => moveImage(i, -1)} className="w-6 h-6 rounded-full bg-white/90 text-navy text-xs">←</button>
                          <button type="button" onClick={() => setForm((f) => ({ ...f, coverImage: i }))} className="w-6 h-6 rounded-full bg-white/90 text-royal-600 flex items-center justify-center">
                            <HiOutlineStar size={12} />
                          </button>
                          <button type="button" onClick={() => moveImage(i, 1)} className="w-6 h-6 rounded-full bg-white/90 text-navy text-xs">→</button>
                          <button type="button" onClick={() => removeImage(i)} className="w-6 h-6 rounded-full bg-white/90 text-red-600 flex items-center justify-center">
                            <HiOutlineXMark size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>Video Upload (URL)</span>
                    <input className={inputClass} value={form.videoUrl} onChange={set("videoUrl")} placeholder="https://..." />
                  </label>
                  <label className="block">
                    <span className={labelClass}>360° Virtual Tour Link</span>
                    <input className={inputClass} value={form.virtualTourUrl} onChange={set("virtualTourUrl")} placeholder="https://..." />
                  </label>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-5">
                <div className="bg-royal-50 border border-royal-100 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-royal-600 flex items-center justify-center shrink-0">
                      <HiSparkles className="text-white text-sm" />
                    </div>
                    <div>
                      <div className="text-navy text-sm font-medium">AI Assist</div>
                      <div className="text-ink/50 text-xs">Generate a description from the details you've entered.</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={runAiAssist}
                    disabled={aiLoading}
                    className="btn-primary !py-2.5 !px-5 shrink-0"
                  >
                    <HiSparkles />
                    {aiLoading ? "Generating..." : "Generate Listing Description"}
                  </button>
                </div>

                <label className="block">
                  <span className={labelClass}>Property Description</span>
                  <textarea rows={5} className={`${inputClass} resize-none`} value={form.description} onChange={set("description")} />
                </label>

                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className={labelClass}>Nearby Schools</span>
                    <input className={inputClass} value={form.nearbySchools} onChange={set("nearbySchools")} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Nearby Hospitals</span>
                    <input className={inputClass} value={form.nearbyHospitals} onChange={set("nearbyHospitals")} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Metro</span>
                    <input className={inputClass} value={form.metro} onChange={set("metro")} />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Shopping Mall</span>
                    <input className={inputClass} value={form.mall} onChange={set("mall")} />
                  </label>
                </div>
                <label className="block">
                  <span className={labelClass}>Connectivity</span>
                  <input className={inputClass} value={form.connectivity} onChange={set("connectivity")} placeholder="10 min to airport, 5 min to highway" />
                </label>

                {aiOutput && (
                  <div className="space-y-3 pt-2">
                    {[
                      ["SEO Description", aiOutput.seoDescription],
                      ["Social Media Caption", aiOutput.socialCaption],
                      ["WhatsApp Marketing Message", aiOutput.whatsappMessage],
                    ].map(([label, text]) => (
                      <div key={label} className="bg-sand rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-mono uppercase tracking-wide text-ink/40">{label}</span>
                          <button type="button" onClick={() => copyToClipboard(text)} className="text-royal-600 hover:text-royal-700">
                            <HiOutlineClipboardDocument size={14} />
                          </button>
                        </div>
                        <p className="text-ink/70 text-xs whitespace-pre-line leading-relaxed">{text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step === 7 && (
              <div className="space-y-5">
                <label className="block">
                  <span className={labelClass}>Meta Title</span>
                  <input className={inputClass} value={form.metaTitle} onChange={set("metaTitle")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Meta Description</span>
                  <textarea rows={3} className={`${inputClass} resize-none`} value={form.metaDescription} onChange={set("metaDescription")} />
                </label>
                <label className="block">
                  <span className={labelClass}>Keywords</span>
                  <input className={inputClass} value={form.keywords} onChange={set("keywords")} placeholder="luxury villa, whitefield, bengaluru" />
                </label>
                <label className="block">
                  <span className={labelClass}>Slug</span>
                  <input className={inputClass} value={form.slug} onChange={set("slug")} placeholder="palm-meadows-villa" />
                </label>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-navy/10">
          <button
            type="button"
            onClick={back}
            disabled={step === 0}
            className="btn-secondary !py-2.5 disabled:opacity-30 disabled:pointer-events-none"
          >
            <HiOutlineArrowLeft /> Back
          </button>

          {step < steps.length - 1 ? (
            <button type="button" onClick={next} className="btn-primary !py-2.5">
              Next <HiOutlineArrowRight />
            </button>
          ) : (
            <div className="flex gap-3">
              <button type="button" onClick={() => handleSave("Draft")} className="btn-secondary !py-2.5">
                Save as Draft
              </button>
              <button type="button" onClick={() => handleSave(form.status)} className="btn-primary !py-2.5">
                <HiOutlineCheck /> {isEdit ? "Save Changes" : "Publish Listing"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
