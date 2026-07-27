import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiStar, HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";
import testimonials from "../data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const current = testimonials[index];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white">
      <div className="container-px max-w-4xl mx-auto text-center">
        <div className="eyebrow justify-center mb-4">
          <span className="w-8 h-px bg-royal-600" />
          Client Notes
        </div>
        <h2 className="section-heading mb-16">What Clients Say</h2>

        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.45 }}
              className="w-full"
            >
              <div className="flex justify-center gap-1 mb-6 text-amber-400 text-lg">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <HiStar key={i} />
                ))}
              </div>
              <p className="font-display text-2xl md:text-3xl text-navy leading-snug mb-8 max-w-2xl mx-auto">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-3">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="text-navy font-medium text-sm">{current.name}</div>
                  <div className="text-ink/50 text-xs">{current.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full border border-navy/15 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors focus-ring"
          >
            <HiOutlineChevronLeft />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === index ? "bg-royal-600 w-6" : "bg-navy/20"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full border border-navy/15 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors focus-ring"
          >
            <HiOutlineChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
