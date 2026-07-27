import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { useAppStore } from "../store/AppStore";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Featured Properties", href: "#properties" },
      { label: "Why Us", href: "#why-us" },
      { label: "About the Firm", href: "#about" },
      { label: "Our Advisors", href: "#agents" },
      { label: "List Your Property", href: "#list-property" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Buyer Representation", href: "#contact" },
      { label: "Seller Representation", href: "#list-property" },
      { label: "Investment Advisory", href: "#contact" },
      { label: "Relocation Support", href: "#contact" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { isAdmin, logout } = useAppStore();
  const navigate = useNavigate();

  const handleAdminLink = () => {
    if (isAdmin) {
      navigate("/admin");
    } else {
      // A signed-in customer needs to log out before switching into an
      // admin session — otherwise /login would just bounce them back.
      logout();
      navigate("/login");
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-navy pt-20 pb-8">
      <div className="container-px max-w-8xl mx-auto">
        <div className="grid lg:grid-cols-[1.3fr_0.7fr_0.7fr_1fr] gap-12 pb-16 border-b border-white/10">
          <div>
            <span className="font-display text-2xl text-white tracking-tight">
              Kohinoor <span className="italic font-normal">Estates</span>
            </span>
            <p className="text-white/50 text-sm leading-relaxed mt-5 max-w-xs">
              RERA-registered real estate advisory for premium apartments,
              villas, and new-development launches across India.
            </p>
            <div className="flex gap-3 mt-6">
              {[FaLinkedinIn, FaInstagram, FaFacebookF].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media link"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:bg-royal-600 hover:border-royal-600 hover:text-white transition-colors focus-ring"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs tracking-widest uppercase text-white/40 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/70 text-sm hover:text-white transition-colors focus-ring rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-white/40 mb-5">
              Market Notes
            </h4>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              One email a month. New listings before they're public, and what
              we're seeing in the market.
            </p>
            {subscribed ? (
              <p className="text-royal-300 text-sm font-medium">
                You're subscribed — welcome aboard.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="min-w-0 flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-royal-400 focus-ring"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-10 h-10 shrink-0 rounded-full bg-royal-600 text-white flex items-center justify-center hover:bg-royal-500 transition-colors focus-ring"
                >
                  <HiOutlineArrowUpRight />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Kohinoor Estates Advisory Pvt. Ltd. All rights reserved. RERA Regd. No. A51800012345.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/70 transition-colors focus-ring rounded">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors focus-ring rounded">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition-colors focus-ring rounded">RERA Disclosures</a>
            <button onClick={handleAdminLink} className="hover:text-white/70 transition-colors focus-ring rounded">
              {isAdmin ? "Admin Dashboard" : "Admin Login"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
