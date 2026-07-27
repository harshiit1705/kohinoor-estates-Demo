import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import BackToTop from "../components/BackToTop";
import AIConcierge from "../components/AIConcierge";
import PropertyEnquiryForm from "../components/PropertyEnquiryForm";
import { HiOutlineShieldCheck, HiOutlineSparkles, HiOutlineCamera, HiOutlineClock } from "react-icons/hi2";

const benefits = [
  { icon: HiOutlineSparkles, title: "Matched to verified tenants", description: "Reach tenants our AI has already qualified." },
  { icon: HiOutlineShieldCheck, title: "Agreement support included", description: "We help with the rental agreement and checks." },
  { icon: HiOutlineCamera, title: "Professional presentation", description: "Photography included at no extra cost." },
  { icon: HiOutlineClock, title: "Faster turnaround", description: "Most rentals are matched within a couple of weeks." },
];

export default function RentProperty() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-20 bg-navy relative overflow-hidden">
        <div className="absolute -right-32 top-0 w-96 h-96 rounded-full bg-royal-600/10 blur-3xl" />
        <div className="relative container-px max-w-4xl mx-auto text-center">
          <div className="eyebrow justify-center mb-4 text-royal-300">
            <span className="w-8 h-px bg-royal-300" />
            For Property Owners
          </div>
          <h1 className="font-display text-white text-4xl md:text-5xl tracking-tight mb-5">
            Rent Your Property
          </h1>
          <p className="text-white/60 max-w-xl mx-auto leading-relaxed">
            Submit your property details below — a Kohinoor advisor will
            review your enquiry and reach out on WhatsApp to confirm next
            steps. Listings are managed by our team, not uploaded directly.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-sand">
        <div className="container-px max-w-8xl mx-auto grid lg:grid-cols-[1fr_1fr] gap-12">
          <PropertyEnquiryForm purpose="Rent" />
          <div className="bg-white rounded-2xl shadow-soft p-8 grid sm:grid-cols-2 gap-6 h-fit">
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
        </div>
      </section>

      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <AIConcierge />
    </div>
  );
}
