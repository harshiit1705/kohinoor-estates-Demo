import { motion } from "framer-motion";
import { HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import agents from "../data/agents";

export default function Agents() {
  return (
    <section id="agents" className="py-24 md:py-32 bg-sand">
      <div className="container-px max-w-8xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <div className="eyebrow mb-4">
              <span className="w-8 h-px bg-royal-600" />
              Our People
            </div>
            <h2 className="section-heading">Meet the Advisors</h2>
          </div>
          <p className="text-ink/60 max-w-sm text-sm leading-relaxed">
            Four specialists, four distinct property categories. You work with
            the one whose focus matches what you're actually buying or selling.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-premium transition-shadow duration-500"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={agent.image}
                  alt={agent.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/0 to-navy/0" />
                <div className="absolute bottom-0 left-0 right-0 p-5 flex gap-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                  <a
                    href={`mailto:${agent.email}`}
                    aria-label={`Email ${agent.name}`}
                    className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-navy hover:bg-white"
                  >
                    <HiOutlineEnvelope />
                  </a>
                  <a
                    href={`tel:${agent.phone}`}
                    aria-label={`Call ${agent.name}`}
                    className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-navy hover:bg-white"
                  >
                    <HiOutlinePhone />
                  </a>
                  <a
                    href="#"
                    aria-label={`${agent.name} on LinkedIn`}
                    className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-navy hover:bg-white"
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href="#"
                    aria-label={`${agent.name} on Instagram`}
                    className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-navy hover:bg-white"
                  >
                    <FaInstagram />
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg text-navy">{agent.name}</h3>
                <p className="text-royal-600 text-xs font-mono tracking-wide mt-0.5">{agent.role}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-navy/10 text-xs text-ink/50">
                  <span>{agent.experience} experience</span>
                  <span>{agent.focus}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
