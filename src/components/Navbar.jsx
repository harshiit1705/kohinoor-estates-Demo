import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const links = [
  { label: "Properties", href: "#properties" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why Us", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "Agents", href: "#agents" },
  { label: "List Property", href: "#list-property" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="container-px max-w-8xl mx-auto flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span
            className={`font-display text-2xl tracking-tight transition-colors ${
              scrolled ? "text-navy" : "text-white"
            }`}
          >
            Kohinoor <span className="italic font-normal">Estates</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors focus-ring rounded ${
                scrolled
                  ? "text-navy/70 hover:text-navy"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className={scrolled ? "btn-primary !py-2.5 !px-5 text-xs" : "btn-ghost-light !py-2.5 !px-5 text-xs"}
          >
            Talk to AI Advisor
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className={`lg:hidden text-2xl focus-ring rounded ${scrolled ? "text-navy" : "text-white"}`}
        >
          <HiOutlineMenu />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy lg:hidden"
          >
            <div className="container-px py-6 flex items-center justify-between">
              <span className="font-display text-2xl text-white">
                Kohinoor <span className="italic">Estates</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-2xl text-white focus-ring rounded"
              >
                <HiOutlineX />
              </button>
            </div>
            <motion.div
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
              className="container-px flex flex-col gap-1 mt-8"
            >
              {links.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    closed: { opacity: 0, y: 16 },
                    open: { opacity: 1, y: 0 },
                  }}
                  className="font-display text-4xl text-white/90 py-3 border-b border-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                variants={{ closed: { opacity: 0, y: 16 }, open: { opacity: 1, y: 0 } }}
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-8 w-fit"
              >
                Talk to AI Advisor
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
