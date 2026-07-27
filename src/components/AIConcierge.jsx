import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiSparkles,
  HiOutlineXMark,
  HiOutlineArrowUpRight,
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import { useAppStore } from "../store/AppStore";

const budgetRanges = [
  { label: "Under ₹50 L", max: 5000000 },
  { label: "₹50 L – ₹1 Cr", max: 10000000 },
  { label: "₹1 Cr – ₹5 Cr", max: 50000000 },
  { label: "₹5 Cr+", max: Infinity },
];

const locations = ["Mumbai", "Bengaluru", "Gurugram", "Pune", "Goa", "Hyderabad", "Open to any city"];
const bhkOptions = ["2 BHK", "3 BHK", "4 BHK", "5+ BHK"];
const purposeOptions = ["Investment", "Self-use"];
const timelineOptions = ["Immediate", "1 – 3 months", "3 – 6 months", "Just exploring"];
const propertyTypes = ["Apartment", "Villa", "Penthouse", "Independent House", "Farmhouse", "Plot / Land"];

const modeOptions = ["Buy / Rent a Home", "Sell / Rent Out My Property"];

const buyerFlow = [
  { key: "budget", question: "What's your budget?", options: budgetRanges.map((b) => b.label) },
  { key: "location", question: "Which city are you looking in?", options: locations },
  { key: "bhk", question: "How many bedrooms (BHK)?", options: bhkOptions },
  { key: "purpose", question: "Is this an investment or for self-use?", options: purposeOptions },
  { key: "timeline", question: "What's your timeline?", options: timelineOptions },
];

const sellerFlow = [
  { key: "listingPurpose", question: "Are you selling or renting it out?", options: ["Selling", "Renting"] },
  { key: "location", question: "Which city is the property in?", options: locations.filter((l) => l !== "Open to any city") },
  { key: "propertyType", question: "What type of property is it?", options: propertyTypes },
  { key: "expectedPrice", question: "What's your expected price range?", options: budgetRanges.map((b) => b.label) },
];

function matchProperties(properties, answers) {
  const bracket = budgetRanges.find((b) => b.label === answers.budget);
  const bhkNum = parseInt(answers.bhk, 10);

  let matches = properties.filter((p) => {
    const budgetOk = bracket ? p.price <= bracket.max : true;
    const locationOk =
      answers.location === "Open to any city" || p.location.includes(answers.location);
    const bhkOk = answers.bhk?.startsWith("5") ? p.beds >= 5 : p.beds >= (bhkNum || 0) - 1;
    return budgetOk && locationOk && bhkOk;
  });

  if (matches.length === 0) {
    matches = [...properties].sort((a, b) => a.price - b.price).slice(0, 2);
  }

  return matches.slice(0, 2);
}

function leadScoreFor(timeline) {
  if (timeline === "Immediate") return 90;
  if (timeline === "1 – 3 months") return 70;
  if (timeline === "3 – 6 months") return 45;
  return 25;
}

export default function AIConcierge() {
  const { properties, addLead, addAppointment, addSellerEnquiry } = useAppStore();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [visitBooked, setVisitBooked] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hi! I'm Kohinoor AI. I'll help you find the perfect property in less than one minute.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  const flow = mode === "seller" ? sellerFlow : buyerFlow;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, step, mode]);

  useEffect(() => {
    if (open && mode === null && messages.length === 1) {
      setTyping(true);
      const t = setTimeout(() => {
        setMessages((m) => [...m, { role: "assistant", text: "First — what brings you here today?" }]);
        setTyping(false);
      }, 700);
      return () => clearTimeout(t);
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const chooseMode = (value) => {
    const chosen = value === modeOptions[1] ? "seller" : "buyer";
    setMode(chosen);
    setMessages((m) => [...m, { role: "user", text: value }]);
    setTyping(true);
    const nextFlow = chosen === "seller" ? sellerFlow : buyerFlow;
    setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: nextFlow[0].question }]);
      setTyping(false);
    }, 700);
  };

  const finishBuyerFlow = (finalAnswers) => {
    const lead = addLead({
      name: "Website Visitor",
      phone: "",
      email: "",
      interestedProperty: finalAnswers.location,
      budget: finalAnswers.budget,
      leadScore: leadScoreFor(finalAnswers.timeline),
      source: "AI Assistant",
    });
    return lead;
  };

  const finishSellerFlow = (finalAnswers) => {
    addSellerEnquiry({
      name: "Website Visitor",
      phone: "",
      email: "",
      city: finalAnswers.location,
      propertyType: finalAnswers.propertyType,
      purpose: finalAnswers.listingPurpose === "Renting" ? "Rent" : "Sell",
      expectedPrice: finalAnswers.expectedPrice,
      source: "AI Assistant",
    });
  };

  const choose = (value) => {
    const key = flow[step].key;
    const nextAnswers = { ...answers, [key]: value };
    setAnswers(nextAnswers);
    setMessages((m) => [...m, { role: "user", text: value }]);
    setTyping(true);

    const isLast = step === flow.length - 1;

    setTimeout(() => {
      if (isLast) {
        if (mode === "seller") {
          finishSellerFlow(nextAnswers);
          setMessages((m) => [
            ...m,
            {
              role: "assistant",
              text: "Thanks! I've forwarded this to our team — an advisor will reach out on WhatsApp to confirm details and schedule photography.",
              sellerDone: true,
            },
          ]);
        } else {
          finishBuyerFlow(nextAnswers);
          setMessages((m) => [
            ...m,
            {
              role: "assistant",
              text: "Perfect, that's everything I need. Here's what I'd recommend for you:",
              recommend: true,
            },
          ]);
        }
        setStep(step + 1);
      } else {
        setMessages((m) => [...m, { role: "assistant", text: flow[step + 1].question }]);
        setStep(step + 1);
      }
      setTyping(false);
    }, 800 + Math.random() * 400);
  };

  const bookVisit = () => {
    addAppointment({
      leadName: "Website Visitor",
      phone: "",
      property: answers.location ? `Property in ${answers.location}` : "General enquiry",
    });
    setVisitBooked(true);
    setMessages((m) => [
      ...m,
      {
        role: "assistant",
        text: "Great choice! I've requested a site visit — you'll get a confirmed time on WhatsApp shortly. 🎉",
        booked: true,
      },
    ]);
  };

  const recommended = mode === "buyer" && step >= flow.length ? matchProperties(properties, answers) : [];
  const done = mode !== null && step >= flow.length;

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI home advisor"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 16 }}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-navy text-white pl-4 pr-5 py-3.5 rounded-full shadow-premium hover:bg-royal-600 transition-colors focus-ring"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <HiSparkles className="text-royal-300 text-lg" />
        <span className="text-sm font-medium hidden sm:inline">Chat with Kohinoor AI</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 w-[92vw] max-w-sm bg-white rounded-2xl shadow-premium overflow-hidden flex flex-col max-h-[75vh]"
          >
            <div className="bg-navy px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-royal-600 flex items-center justify-center">
                  <HiSparkles className="text-white text-sm" />
                </div>
                <div>
                  <div className="text-white text-sm font-medium leading-tight">Kohinoor AI</div>
                  <div className="text-white/40 text-[11px] font-mono flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Your Personal Property Advisor
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close advisor"
                className="text-white/60 hover:text-white transition-colors focus-ring rounded"
              >
                <HiOutlineXMark size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-sand">
              {messages.map((m, i) => (
                <div key={i}>
                  <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] text-sm leading-relaxed px-4 py-2.5 rounded-2xl flex items-start gap-2 ${
                        m.role === "user"
                          ? "bg-royal-600 text-white rounded-br-sm"
                          : "bg-white text-navy shadow-soft rounded-bl-sm"
                      }`}
                    >
                      {(m.booked || m.sellerDone) && (
                        <HiOutlineCheckCircle className="text-emerald-500 text-lg shrink-0 mt-0.5" />
                      )}
                      <span>{m.text}</span>
                    </div>
                  </div>

                  {m.recommend && (
                    <div className="mt-3 space-y-2">
                      {recommended.map((p) => (
                        <a
                          key={p.id}
                          href="#properties"
                          onClick={() => setOpen(false)}
                          className="flex gap-3 bg-white rounded-xl shadow-soft p-2.5 hover:shadow-premium transition-shadow group"
                        >
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-navy text-xs font-medium truncate">{p.title}</div>
                            <div className="text-ink/50 text-[11px] truncate">{p.location}</div>
                            <div className="font-mono text-royal-600 text-xs mt-0.5">{p.priceLabel}</div>
                          </div>
                          <HiOutlineArrowUpRight className="text-navy/30 group-hover:text-royal-600 shrink-0 self-center transition-colors" />
                        </a>
                      ))}
                      <div className="flex gap-2 mt-2">
                        {!visitBooked && (
                          <button
                            onClick={bookVisit}
                            className="btn-secondary flex-1 !py-2.5 !text-xs !border-navy/15"
                          >
                            <HiOutlineCalendarDays />
                            Book a Visit
                          </button>
                        )}
                        <a
                          href="https://wa.me/919820014432"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary flex-1 !py-2.5 !text-xs"
                        >
                          Continue on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  {m.sellerDone && (
                    <div className="mt-3">
                      <a
                        href="https://wa.me/919820014432"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full !py-2.5 !text-xs"
                      >
                        Continue on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white shadow-soft rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-navy/30"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {!typing && mode === null && (
              <div className="px-5 pb-4 pt-1 flex flex-wrap gap-2 bg-sand shrink-0 border-t border-navy/5">
                {modeOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => chooseMode(opt)}
                    className="text-[11px] font-medium text-navy/70 bg-white border border-navy/10 rounded-full px-3 py-1.5 hover:border-royal-400 hover:text-royal-600 transition-colors focus-ring"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {!typing && mode !== null && step < flow.length && (
              <div className="px-5 pb-4 pt-1 flex flex-wrap gap-2 bg-sand shrink-0 border-t border-navy/5">
                {flow[step].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => choose(opt)}
                    className="text-[11px] font-medium text-navy/70 bg-white border border-navy/10 rounded-full px-3 py-1.5 hover:border-royal-400 hover:text-royal-600 transition-colors focus-ring"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {done && (
              <div className="px-5 py-3 bg-sand shrink-0 border-t border-navy/5 text-center">
                <span className="text-[11px] font-mono text-ink/40">
                  Your advisor is a WhatsApp message away, anytime.
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
