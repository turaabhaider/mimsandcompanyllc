import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  Anchor,
  ShieldCheck,
  Maximize2,
} from "lucide-react";

function InstagramIcon({
  size = 16,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// --- TYPES ---
interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  anchor: string;
}

interface PackageItem {
  id: string;
  name: string;
  category: string;
  pricePlaceholder: string;
  description: string;
  highlights: string[];
  image: string;
  featured?: boolean;
}

interface GalleryItem {
  id: number;
  title: string;
  category: "Exterior" | "Interior" | "Marine";
  image: string;
}

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  vehicle: string;
}

// --- DATA (Editable Placeholders Where Business Details Are Pending) ---
const SERVICES: Service[] = [
  {
    id: "exterior",
    title: "Exterior Detailing",
    subtitle: "Paint & Surface Care",
    description:
      "Restore your vehicle's exterior with careful washing and detailing that brings back its clean, polished appearance.",
    image:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1400&q=80",
    anchor: "#packages",
  },
  {
    id: "interior",
    title: "Interior Detailing",
    subtitle: "Cabin Restoration",
    description:
      "Refresh your driving environment with detailed interior cleaning and attention to every surface.",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=80",
    anchor: "#packages",
  },
  {
    id: "marine",
    title: "Marine Detailing",
    subtitle: "Yacht & Boat Care",
    description:
      "Keep your marine investment looking its best with professional washing and detailing services.",
    image:
      "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1400&q=80",
    anchor: "#packages",
  },
];

const PACKAGES: PackageItem[] = [
  {
    id: "pkg-01",
    name: "Package Name Placeholder 01",
    category: "Auto — Exterior / Refresh",
    pricePlaceholder: "Contact for Pricing",
    description:
      "Editable package description. Replace with your exact package details from your Instagram highlights.",
    highlights: [
      "Service inclusion placeholder 01",
      "Service inclusion placeholder 02",
      "Service inclusion placeholder 03",
      "Service inclusion placeholder 04",
    ],
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pkg-02",
    name: "Package Name Placeholder 02",
    category: "Auto — Complete Detail",
    pricePlaceholder: "Contact for Pricing",
    description:
      "Editable package description. Replace with your exact full interior & exterior package inclusions.",
    highlights: [
      "Service inclusion placeholder 01",
      "Service inclusion placeholder 02",
      "Service inclusion placeholder 03",
      "Service inclusion placeholder 04",
    ],
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "pkg-03",
    name: "Package Name Placeholder 03",
    category: "Marine — Boat & Yacht",
    pricePlaceholder: "Contact for Pricing",
    description:
      "Editable package description. Replace with your exact marine washing and detailing inclusions.",
    highlights: [
      "Service inclusion placeholder 01",
      "Service inclusion placeholder 02",
      "Service inclusion placeholder 03",
      "Service inclusion placeholder 04",
    ],
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Exterior Gloss Finish (Stock Placeholder)",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Luxury Cockpit Detail (Stock Placeholder)",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Marine Hull Wash (Stock Placeholder)",
    category: "Marine",
    image:
      "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Deep Paint Reflection (Stock Placeholder)",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Leather & Trim Care (Stock Placeholder)",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Deck & Vessel Refresh (Stock Placeholder)",
    category: "Marine",
    image:
      "https://images.unsplash.com/photo-1528154291023-a6525fabe5b4?auto=format&fit=crop&w=1200&q=80",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "Placeholder Review: Replace this development card with a verified customer testimonial from Mims & Company LLC.",
    author: "Verified Client Name Placeholder",
    vehicle: "Vehicle / Vessel Type",
  },
  {
    id: 2,
    quote:
      "Placeholder Review: Insert real client feedback highlighting convenience, quality, and attention to detail.",
    author: "Verified Client Name Placeholder",
    vehicle: "Vehicle / Vessel Type",
  },
  {
    id: 3,
    quote:
      "Placeholder Review: Insert verified Orlando auto or marine detailing review once approved for publication.",
    author: "Verified Client Name Placeholder",
    vehicle: "Vehicle / Vessel Type",
  },
];

const IG_IMAGES = [
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80",
];

// Reusable Motion Variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<
    "All" | "Exterior" | "Interior" | "Marine"
  >("All");
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    vehicleType: "Car",
    serviceInterested: "Exterior Detailing",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "error" | "submitted"
  >("idle");
  const [formErrorMsg, setFormErrorMsg] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredGallery =
    activeGalleryFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeGalleryFilter);

  const handleSelectPackage = (pkgName: string) => {
    setFormData((prev) => ({ ...prev, serviceInterested: pkgName }));
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim()
    ) {
      setFormStatus("error");
      setFormErrorMsg("Please fill out your name, phone number, and email.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus("error");
      setFormErrorMsg("Please enter a valid email address.");
      return;
    }
    // Note: Connect this handler to your backend / Formspree / EmailJS endpoint before production.
    setFormStatus("submitted");
    setFormErrorMsg("");
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Auto Detailing", href: "#services" },
    { label: "Marine Detailing", href: "#services" },
    { label: "Packages", href: "#packages" },
    { label: "About Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#101010] text-white font-body selection:bg-[#C6A15B] selection:text-[#080808]">
      {/* ================= 4. NAVIGATION ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#home"
            className="flex flex-col leading-none group focus:outline-none"
          >
            <span className="font-heading text-lg md:text-xl font-bold tracking-[0.22em] text-white">
              MIMS <span className="text-[#C6A15B]">&</span> COMPANY
            </span>
            <span className="text-[10px] tracking-[0.35em] text-[#A3A3A3] uppercase mt-1">
              Orlando, FL
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.18em] text-[#A3A3A3] hover:text-[#C6A15B] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#080808] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8b572] transition-colors duration-300"
            >
              Book Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:hidden bg-[#080808] border-b border-white/10 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.2em] text-[#A3A3A3] hover:text-[#C6A15B] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex justify-center bg-[#C6A15B] text-[#080808] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ================= 3. HERO SECTION ================= */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808]"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=2000&q=85"
            alt="Luxury dark sports car detailing"
            className="w-full h-full object-cover scale-105 opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/50 to-[#101010]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] md:text-xs font-medium uppercase tracking-[0.35em] text-[#C6A15B] mb-6"
          >
            ORLANDO, FLORIDA &nbsp;|&nbsp; AUTO &amp; MARINE DETAILING
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6"
          >
            Your Vehicle Deserves More Than Just a Wash.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Premium auto and marine detailing designed to protect your
            investment, restore its shine, and give you your time back.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <a
              href="#packages"
              className="w-full sm:w-auto bg-[#C6A15B] text-[#080808] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#d8b572] transition-all duration-300"
            >
              Explore Our Packages
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto border border-white/30 text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-all duration-300"
            >
              Book Your Detail
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="text-xs tracking-[0.2em] uppercase text-[#A3A3A3]"
          >
            Professional Care. Exceptional Results. Every Detail Matters.
          </motion.p>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#A3A3A3]">
            Scroll
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#C6A15B] to-transparent" />
        </motion.div>
      </section>

      {/* ================= 5. SERVICES SECTION ================= */}
      <section id="services" className="py-24 md:py-32 bg-[#101010]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
                Our Craft
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
                Exceptional Care. Every Surface.
              </h2>
            </div>
            <p className="text-[#A3A3A3] max-w-md text-sm md:text-base leading-relaxed">
              From daily drivers to luxury vehicles and marine vessels, we bring
              professional detailing directly into your routine.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-[#080808] border border-white/5 overflow-hidden flex flex-col"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#C6A15B] mb-2">
                    {service.subtitle}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold mb-4">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#A3A3A3] leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  <a
                    href={service.anchor}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white group-hover:text-[#C6A15B] transition-colors"
                  >
                    Explore Service
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. PACKAGES SECTION ================= */}
      <section
        id="packages"
        className="py-24 md:py-32 bg-[#080808] border-y border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
              Detailing Menu
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Find Your Perfect Detail.
            </h2>
            <p className="text-[#A3A3A3] text-sm md:text-base leading-relaxed">
              Choose the detailing package that fits your vehicle and your
              needs.{" "}
              <span className="text-white/70">
                (Editable placeholders — replace with exact Instagram highlight
                packages.)
              </span>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex flex-col bg-[#101010] border ${
                  pkg.featured ? "border-[#C6A15B]/60" : "border-white/10"
                }`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                  />
                  {pkg.featured && (
                    <span className="absolute top-4 right-4 bg-[#C6A15B] text-[#080808] text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1">
                      Featured Slot
                    </span>
                  )}
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#C6A15B] mb-2">
                    {pkg.category}
                  </p>
                  <h3 className="font-heading text-2xl font-semibold mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-lg font-heading text-white/90 mb-5">
                    {pkg.pricePlaceholder}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {pkg.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-white/80"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#C6A15B] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.name)}
                    className={`w-full py-3.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                      pkg.featured
                        ? "bg-[#C6A15B] text-[#080808] hover:bg-[#d8b572]"
                        : "border border-white/25 text-white hover:border-[#C6A15B] hover:text-[#C6A15B]"
                    }`}
                  >
                    Book This Package
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-16 border border-white/10 bg-[#101010] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div>
              <h3 className="font-heading text-2xl font-semibold mb-2">
                Not Sure Which Package Is Right for You?
              </h3>
              <p className="text-sm text-[#A3A3A3]">
                Contact us and we&apos;ll help you find the right option.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 bg-transparent border border-[#C6A15B] text-[#C6A15B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A15B] hover:text-[#080808] transition-colors"
            >
              Get Package Recommendations
            </a>
          </motion.div>
        </div>
      </section>

      {/* ================= 7. WHY CHOOSE US ================= */}
      <section id="why-us" className="py-24 md:py-32 bg-[#101010]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80"
              alt="Professionally detailed luxury vehicle"
              className="w-full h-[520px] object-cover"
            />
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#080808] border border-[#C6A15B]/40 p-6 max-w-xs">
              <p className="font-heading text-xl text-[#C6A15B] mb-1">
                &ldquo;Win Your Time Back.&rdquo;
              </p>
              <p className="text-xs text-[#A3A3A3] uppercase tracking-[0.2em]">
                Mims &amp; Company LLC
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
              The Standard
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-10 leading-tight">
              More Than Clean. It&apos;s Peace of Mind.
            </h2>

            <div className="space-y-8">
              {[
                {
                  num: "01",
                  title: "Your Time Back",
                  desc: "Enjoy a professionally cared-for vehicle without sacrificing your valuable time.",
                  icon: Clock,
                },
                {
                  num: "02",
                  title: "Attention to Detail",
                  desc: "We focus on the little details that make a noticeable difference.",
                  icon: Sparkles,
                },
                {
                  num: "03",
                  title: "Auto & Marine Care",
                  desc: "One detailing service for both your vehicles and marine investments.",
                  icon: Anchor,
                },
                {
                  num: "04",
                  title: "Convenient Experience",
                  desc: "Get in touch to discuss the detailing service that works for your needs.",
                  icon: ShieldCheck,
                },
              ].map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.num}
                    className="flex gap-5 border-b border-white/10 pb-6"
                  >
                    <span className="font-heading text-sm text-[#C6A15B] mt-1">
                      {benefit.num}
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-semibold mb-1.5 flex items-center gap-2">
                        {benefit.title}
                        <Icon size={16} className="text-[#C6A15B]/70" />
                      </h3>
                      <p className="text-sm text-[#A3A3A3] leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 8. BEFORE & AFTER GALLERY ================= */}
      <section
        id="gallery"
        className="py-24 md:py-32 bg-[#080808] border-y border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
                Portfolio
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold">
                See the Difference.
              </h2>
              <p className="text-xs text-[#A3A3A3] mt-3">
                *Temporary licensed stock imagery shown. Replace with official
                Mims &amp; Company LLC client transformations.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Exterior", "Interior", "Marine"] as const).map(
                (filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveGalleryFilter(filter)}
                    className={`px-5 py-2 text-xs uppercase tracking-[0.18em] border transition-colors ${
                      activeGalleryFilter === filter
                        ? "bg-[#C6A15B] border-[#C6A15B] text-[#080808] font-semibold"
                        : "border-white/15 text-[#A3A3A3] hover:border-[#C6A15B] hover:text-white"
                    }`}
                  >
                    {filter}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxImage(item)}
                className="group relative h-72 overflow-hidden cursor-pointer bg-[#101010] text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#080808]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-[#C6A15B]">
                        {item.category}
                      </p>
                      <p className="text-sm font-medium text-white mt-1">
                        {item.title}
                      </p>
                    </div>
                    <Maximize2 size={18} className="text-[#C6A15B]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <div
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-[#C6A15B] flex items-center gap-2 text-xs uppercase tracking-[0.2em]"
              >
                Close <X size={20} />
              </button>
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full max-h-[80vh] object-contain border border-white/10"
              />
              <p className="text-sm text-[#A3A3A3] mt-4">
                {lightboxImage.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= 9. HOW IT WORKS ================= */}
      <section className="py-24 md:py-32 bg-[#101010]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
              Simple Process
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold">
              How It Works.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "Choose Your Service",
                desc: "Explore our available detailing packages.",
              },
              {
                step: "02",
                title: "Get in Touch",
                desc: "Call or email us to discuss your vehicle and preferred service.",
              },
              {
                step: "03",
                title: "Enjoy the Results",
                desc: "Get back to enjoying your clean, refreshed vehicle.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-[#080808] border border-white/5 p-10"
              >
                <span className="font-heading text-5xl font-bold text-[#C6A15B]/30 block mb-6">
                  {item.step}
                </span>
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 10. TESTIMONIALS ================= */}
      <section className="py-24 bg-[#080808] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
            Client Feedback
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-12">
            Trusted Care. Impressive Results.
          </h2>

          <div className="bg-[#101010] border border-white/10 p-10 md:p-14 relative">
            <p className="text-lg md:text-2xl font-light text-white/90 leading-relaxed mb-8">
              &ldquo;{TESTIMONIALS[currentTestimonial].quote}&rdquo;
            </p>
            <p className="font-heading text-sm uppercase tracking-[0.2em] text-[#C6A15B]">
              {TESTIMONIALS[currentTestimonial].author}
            </p>
            <p className="text-xs text-[#A3A3A3] mt-1">
              {TESTIMONIALS[currentTestimonial].vehicle}
            </p>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={() =>
                  setCurrentTestimonial((prev) =>
                    prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                aria-label="Previous Testimonial"
                className="p-2.5 border border-white/15 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentTestimonial((prev) =>
                    prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next Testimonial"
                className="p-2.5 border border-white/15 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <p className="text-[11px] text-[#A3A3A3] mt-4">
            Development placeholder — only verified customer reviews should be
            published here.
          </p>
        </div>
      </section>

      {/* ================= 11. INSTAGRAM SECTION ================= */}
      <section className="py-24 bg-[#101010]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
                @mimsandcompanyllc
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold mb-3">
                Follow the Details.
              </h2>
              <p className="text-sm text-[#A3A3A3]">
                See our latest detailing work, updates, and transformations.
              </p>
            </div>
            <a
              href="https://www.instagram.com/mimsandcompanyllc/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C6A15B] text-[#C6A15B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A15B] hover:text-[#080808] transition-colors"
            >
              <InstagramIcon size={16} />
              Follow Us on Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {IG_IMAGES.map((img, i) => (
              <a
                key={i}
                href="https://www.instagram.com/mimsandcompanyllc/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-[#080808]"
              >
                <img
                  src={img}
                  alt={`Instagram preview ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <InstagramIcon size={28} className="text-[#C6A15B]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 12. CONTACT & BOOKING ================= */}
      <section
        id="contact"
        className="py-24 md:py-32 bg-[#080808] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#C6A15B] mb-3">
              Book Your Detail
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight mb-6">
              Ready to Give Your Vehicle the Care It Deserves?
            </h2>
            <p className="text-[#A3A3A3] text-sm md:text-base leading-relaxed mb-10 max-w-md">
              Let&apos;s get your vehicle looking its best. Reach out today and
              take the first step.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-[#101010] border border-white/10 flex items-center justify-center text-[#C6A15B]">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                    Phone
                  </p>
                  <a
                    href="tel:4075929998"
                    className="text-white hover:text-[#C6A15B] transition-colors"
                  >
                    (407) 592-9998
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-[#101010] border border-white/10 flex items-center justify-center text-[#C6A15B]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                    Email
                  </p>
                  <a
                    href="mailto:mimsandcompany@gmail.com"
                    className="text-white hover:text-[#C6A15B] transition-colors"
                  >
                    mimsandcompany@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-[#101010] border border-white/10 flex items-center justify-center text-[#C6A15B]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                    Location
                  </p>
                  <p className="text-white">Orlando, Florida</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:4075929998"
                className="inline-flex justify-center items-center gap-2 bg-[#C6A15B] text-[#080808] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#d8b572] transition-colors"
              >
                <Phone size={15} /> Call Now
              </a>
              <a
                href="mailto:mimsandcompany@gmail.com"
                className="inline-flex justify-center items-center gap-2 border border-white/25 text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                <Mail size={15} /> Send an Email
              </a>
            </div>
          </div>

          <div className="bg-[#101010] border border-white/10 p-8 md:p-10">
            <h3 className="font-heading text-2xl font-semibold mb-6">
              Request a Detail
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  placeholder="John Doe"
                  className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C6A15B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="(407) 000-0000"
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] mb-2">
                    Vehicle Type
                  </label>
                  <select
                    value={formData.vehicleType}
                    onChange={(e) =>
                      setFormData({ ...formData, vehicleType: e.target.value })
                    }
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C6A15B]"
                  >
                    <option value="Car">Car</option>
                    <option value="SUV">SUV</option>
                    <option value="Truck">Truck</option>
                    <option value="Boat">Boat</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] mb-2">
                    Service Interested In
                  </label>
                  <input
                    type="text"
                    value={formData.serviceInterested}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        serviceInterested: e.target.value,
                      })
                    }
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3] mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us about your vehicle or boat and preferred timing..."
                  className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C6A15B]"
                />
              </div>

              {formStatus === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-xs">
                  <AlertCircle size={15} />
                  <span>{formErrorMsg}</span>
                </div>
              )}

              {formStatus === "submitted" && (
                <div className="flex items-start gap-2 bg-[#C6A15B]/10 border border-[#C6A15B]/40 p-4 text-xs text-[#C6A15B]">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                  <span>
                    Form validated successfully! Connect this form to a backend
                    or email service (e.g., Formspree/EmailJS) to receive live
                    submissions. For immediate booking, please call (407)
                    592-9998.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#C6A15B] text-[#080808] py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#d8b572] transition-colors"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= 13. FOOTER ================= */}
      <footer className="bg-[#080808] border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <p className="font-heading text-lg font-bold tracking-[0.22em] text-white mb-2">
              MIMS <span className="text-[#C6A15B]">&</span> COMPANY
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-[#C6A15B] mb-4">
              &ldquo;Win Your Time Back.&rdquo;
            </p>
            <p className="text-sm text-[#A3A3A3] leading-relaxed">
              Professional auto and marine washing and detailing in Orlando,
              Florida.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-white mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-[#A3A3A3]">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#C6A15B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-white mb-5">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-[#A3A3A3]">
              <li>
                <a
                  href="#services"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  Exterior Detailing
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  Interior Detailing
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  Marine Detailing
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  Detailing Packages
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.25em] text-white mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-[#A3A3A3]">
              <li>Orlando, Florida</li>
              <li>
                <a
                  href="tel:4075929998"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  (407) 592-9998
                </a>
              </li>
              <li>
                <a
                  href="mailto:mimsandcompany@gmail.com"
                  className="hover:text-[#C6A15B] transition-colors"
                >
                  mimsandcompany@gmail.com
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://www.instagram.com/mimsandcompanyllc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C6A15B] hover:underline"
                >
                  <InstagramIcon size={16} /> @mimsandcompanyllc
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>
            &copy; {new Date().getFullYear()} Mims &amp; Company LLC. All rights
            reserved.
          </p>
          <p className="tracking-[0.2em] uppercase">Win Your Time Back.</p>
        </div>
      </footer>
    </div>
  );
}