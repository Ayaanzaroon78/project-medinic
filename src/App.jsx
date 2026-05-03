import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Ambulance,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Facebook,
  Filter,
  HeartPulse,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Twitter,
  UserRound,
  X
} from "lucide-react";
import {
  blogPosts,
  departments,
  doctors,
  featureImages,
  heroSlides,
  partners,
  serviceBadges,
  services,
  slots,
  stats,
  testimonials,
  triageCards
} from "./data/siteData";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Departments", to: "/departments" },
  { label: "Doctors", to: "/doctors" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" }
];

const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a reachable phone number."),
  subject: z.string().min(1, "Choose a subject."),
  message: z.string().min(10, "Tell us a little more.")
});

const miniBookingSchema = z.object({
  name: z.string().min(2, "Name is required."),
  phone: z.string().min(7, "Phone is required."),
  department: z.string().min(1, "Choose a department."),
  date: z.string().refine((value) => isFutureDate(value), "Choose today or a future date.")
});

const appointmentSchema = z.object({
  department: z.string().min(1, "Choose a department."),
  doctor: z.string().min(1, "Choose a doctor."),
  date: z.string().refine((value) => isFutureDate(value), "Choose today or a future date."),
  time: z.string().min(1, "Choose a time."),
  name: z.string().min(2, "Enter the patient name."),
  dob: z.string().min(1, "Enter date of birth."),
  phone: z.string().min(7, "Enter a reachable phone number."),
  email: z.string().email("Enter a valid email address."),
  reason: z.string().min(8, "Add a short visit reason."),
  insurance: z.string().optional(),
  notes: z.string().optional()
});

function isFutureDate(value) {
  if (!value) return false;
  const chosen = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return chosen >= today;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <EmergencyBanner />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/:id" element={<DoctorProfilePage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function EmergencyBanner() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 bg-mednic-navy text-white">
      <div className="container-grid flex min-h-12 flex-wrap items-center justify-between gap-3 py-2 text-xs sm:text-sm">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex items-center gap-2 rounded-full px-2 py-1 font-semibold"
          aria-expanded={open}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mednic-red opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mednic-red" />
          </span>
          24/7 Emergency
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/90">
          <a className="focus-ring inline-flex items-center gap-2 rounded-full" href="tel:+00201061245741">
            <Phone size={15} aria-hidden="true" /> (002) 01061245741
          </a>
          <a
            className="focus-ring hidden items-center gap-2 rounded-full md:inline-flex"
            href="https://maps.google.com/?q=Brooklyn%20New%20York"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={15} aria-hidden="true" /> Brooklyn, New York
          </a>
          <span className="hidden items-center gap-2 lg:inline-flex">
            <Clock size={15} aria-hidden="true" /> Mon-Fri: 8:00am - 7:00pm
          </span>
          <TopSearch />
          <span className="hidden items-center gap-2 sm:inline-flex">
            <Facebook size={15} aria-hidden="true" />
            <Instagram size={15} aria-hidden="true" />
            <Twitter size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#09213e]"
          >
            <div className="container-grid grid gap-3 py-3 text-sm md:grid-cols-3">
              <span>Emergency entrance: East Wing, ambulance dock open all day.</span>
              <span>Call first for stroke, chest pain, trauma, or severe breathing distress.</span>
              <Link className="font-semibold text-mednic-teal" to="/emergency">
                View emergency triage guide
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TopSearch() {
  const [active, setActive] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        className="focus-ring inline-flex items-center gap-2 rounded-full"
        onClick={() => setActive((value) => !value)}
        aria-label="Open search"
      >
        <Search size={16} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {active && (
          <motion.label
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 220, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="absolute right-0 top-7 overflow-hidden"
          >
            <span className="sr-only">Search MEDNIC</span>
            <input className="field h-10 bg-white text-mednic-navy" placeholder="Search doctors, services..." />
          </motion.label>
        )}
      </AnimatePresence>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-12 z-40 transition ${scrolled ? "glass-nav shadow-sm" : "bg-white/75 backdrop-blur"}`}>
      <div className="container-grid flex min-h-20 items-center justify-between gap-4">
        <Link className="focus-ring flex items-center gap-3 rounded-lg" to="/" aria-label="MEDNIC home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-mednic-teal text-white">
            <HeartPulse size={25} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-xl font-extrabold tracking-wide text-mednic-navy">MEDNIC</span>
            <span className="block text-xs font-semibold text-mednic-gray">Hospital Group</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                `focus-ring rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-teal-50 ${
                  isActive ? "text-mednic-teal" : "text-mednic-navy"
                }`
              }
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => setMegaOpen((value) => !value)}
            className="btn-secondary px-4"
            aria-expanded={megaOpen}
          >
            <Menu size={18} aria-hidden="true" /> Departments
          </button>
          <Link className="btn-primary" to="/appointments">
            <CalendarDays size={18} aria-hidden="true" /> Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-slate-200 lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="hidden border-t border-slate-100 bg-white shadow-card lg:block"
          >
            <div className="container-grid grid gap-4 py-6 md:grid-cols-4">
              {departments.slice(0, 8).map((dept) => {
                const Icon = dept.icon;
                return (
                  <Link
                    key={dept.id}
                    to="/departments"
                    onClick={() => setMegaOpen(false)}
                    className="focus-ring rounded-xl border border-slate-100 p-4 transition hover:-translate-y-1 hover:border-mednic-teal hover:shadow-card"
                  >
                    <Icon className="mb-3 text-mednic-teal" size={24} aria-hidden="true" />
                    <span className="block font-bold text-mednic-navy">{dept.name}</span>
                    <span className="text-sm text-mednic-gray">{dept.services} services</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-mednic-navy/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="ml-auto h-full w-[min(88vw,380px)] bg-white p-6 shadow-float"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-extrabold text-mednic-navy">MEDNIC</span>
                <button
                  type="button"
                  className="focus-ring grid h-10 w-10 place-items-center rounded-full bg-slate-100"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X aria-hidden="true" />
                </button>
              </div>
              <nav className="mt-8 grid gap-2" aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.035 }}
                  >
                    <NavLink
                      onClick={() => setMenuOpen(false)}
                      className="focus-ring block rounded-xl px-4 py-3 font-semibold text-mednic-navy hover:bg-teal-50"
                      to={item.to}
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <Link onClick={() => setMenuOpen(false)} className="btn-primary mt-8 w-full" to="/appointments">
                <CalendarDays size={18} aria-hidden="true" /> Book Appointment
              </Link>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm({ defaultValues: { email: "" } });

  const onSubmit = () => {
    setTimeout(() => reset(), 1800);
  };

  return (
    <footer className="bg-mednic-navy text-white">
      <div className="container-grid grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-mednic-teal">
              <HeartPulse aria-hidden="true" />
            </span>
            <span className="text-2xl font-extrabold">MEDNIC</span>
          </div>
          <p className="mt-5 text-sm leading-6 text-white/75">
            Excellence in care, innovation in design. A modern hospital experience for families, specialists,
            emergency callers, and healthcare researchers.
          </p>
          <a className="mt-5 inline-flex items-center gap-2 font-semibold text-mednic-teal" href="tel:+00201061245741">
            <Phone size={18} aria-hidden="true" /> (002) 01061245741
          </a>
        </div>
        <FooterList title="Quick Links" items={["Home", "About", "Doctors", "Blog", "Careers", "FAQs"]} />
        <FooterList title="Departments" items={departments.slice(0, 8).map((item) => item.name)} />
        <div>
          <h2 className="text-lg font-bold">Newsletter</h2>
          <p className="mt-4 text-sm text-white/75">Monthly health tips and MEDNIC care updates.</p>
          <form className="mt-5 space-y-3" onSubmit={handleSubmit(onSubmit)}>
            <label className="block">
              <span className="sr-only">Email address</span>
              <input
                className={`field ${errors.email ? "field-error" : ""}`}
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required.",
                  pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email." }
                })}
              />
            </label>
            {errors.email && <p className="text-sm text-red-200">{errors.email.message}</p>}
            <button className="btn-primary w-full" type="submit">
              Subscribe
            </button>
            {isSubmitSuccessful && <p className="text-sm text-mednic-teal">Subscription demo confirmed.</p>}
            <p className="text-xs text-white/55">No real patient data is stored in this demo.</p>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-grid flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-white/65">
          <span>Copyright © 2026 MEDNIC</span>
          <span>Privacy Policy | Terms of Use | Sitemap</span>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }) {
  return (
    <div>
      <h2 className="text-lg font-bold">{title}</h2>
      <ul className="mt-4 space-y-2 text-sm text-white/72">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl font-extrabold text-mednic-navy md:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-7 text-mednic-gray">{text}</p>}
    </div>
  );
}

function PageHero({ eyebrow, title, text, image = featureImages.hospital }) {
  return (
    <section className="relative min-h-[360px] overflow-hidden">
      <img className="absolute inset-0 h-full w-full object-cover" src={image} alt="" />
      <div className="absolute inset-0 hero-gradient" />
      <div className="container-grid relative flex min-h-[360px] flex-col justify-center py-16 text-white">
        <div className="text-sm font-semibold text-mednic-teal">Home / {eyebrow}</div>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82">{text}</p>}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <HeroSlider />
      <StatsBar />
      <AboutPreview />
      <ServicesGrid />
      <WhyChoose />
      <FeaturedDoctors />
      <AppointmentStrip />
      <Testimonials />
      <LatestBlog />
      <PartnersStrip />
    </>
  );
}

function HeroSlider() {
  return (
    <section className="relative overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        navigation
        pagination={{ clickable: true }}
        className="min-h-[680px]"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative min-h-[680px]">
              <motion.img
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 6 }}
                className="absolute inset-0 h-full w-full object-cover"
                src={slide.image}
                alt=""
              />
              <div className="absolute inset-0 hero-gradient" />
              <div className="container-grid relative flex min-h-[680px] items-center pb-14 pt-24 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="max-w-3xl"
                >
                  <span className="mb-5 inline-flex rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-mednic-teal backdrop-blur">
                    {slide.eyebrow}
                  </span>
                  <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{slide.title}</h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">{slide.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {serviceBadges.map((badge) => {
                      const Icon = badge.icon;
                      return (
                        <span
                          key={badge.label}
                          className="inline-flex items-center gap-2 rounded-full bg-white/14 px-4 py-2 text-sm font-semibold backdrop-blur"
                        >
                          <Icon size={18} aria-hidden="true" /> {badge.label}
                        </span>
                      );
                    })}
                  </div>
                  <Link className="btn-primary mt-9" to={slide.link}>
                    {slide.cta} <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="bg-gradient-to-r from-mednic-navy via-mednic-sky to-mednic-teal py-8 text-white">
      <div className="container-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            <p className="mt-1 text-sm font-semibold text-white/78">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AnimatedNumber({ value, suffix }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let frame;
    const started = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - started) / 1200, 1);
      setCount(Math.floor(value * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return (
    <div className="text-3xl font-extrabold md:text-4xl">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

function AboutPreview() {
  return (
    <section className="section-pad bg-mednic-soft">
      <div className="container-grid grid items-center gap-12 lg:grid-cols-2">
        <div className="relative min-h-[460px]">
          <img
            className="absolute left-0 top-0 h-72 w-[78%] rounded-xl object-cover shadow-card"
            src={featureImages.about}
            alt="Bright MEDNIC hospital corridor"
          />
          <img
            className="absolute bottom-0 right-0 h-72 w-[68%] rounded-xl border-8 border-mednic-soft object-cover shadow-card"
            src={featureImages.team}
            alt="MEDNIC doctors reviewing a care plan"
          />
          <div className="absolute left-8 top-72 grid h-36 w-36 place-items-center rounded-full bg-mednic-teal p-4 text-center text-sm font-extrabold text-white shadow-float">
            35 Years of Trusted Healthcare
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="About MEDNIC"
            title="Clinical precision with the warmth families remember."
            text="MEDNIC brings specialists, diagnostics, emergency response, and patient-first digital access into one connected hospital experience."
          />
          <div className="mt-6 space-y-4 leading-7 text-mednic-gray">
            <p>
              Our mission is to make high-quality healthcare easier to understand and faster to access. Patients can
              explore doctors, departments, schedules, and educational resources before they arrive.
            </p>
            <p>
              Every touchpoint is designed for trust: visible emergency access, clear credentials, accessible forms,
              and responsive design that works when people are on the move.
            </p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {["JCI-inspired quality culture", "Patient navigation from first click"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 font-semibold text-mednic-navy">
                <BadgeCheck className="text-mednic-teal" size={20} aria-hidden="true" /> {item}
              </span>
            ))}
          </div>
          <Link className="btn-primary mt-8" to="/about">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  return (
    <section className="section-pad bg-white">
      <div className="container-grid">
        <SectionHeading
          centered
          eyebrow="Our Medical Services"
          title="Specialized care for everyday and complex needs."
          text="Explore the services patients rely on most, from preventive exams to advanced diagnostics and urgent care."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="card group p-6 transition hover:-translate-y-1 hover:border-mednic-teal">
      <div className="grid h-14 w-14 place-items-center rounded-xl bg-teal-50 text-mednic-teal transition group-hover:bg-mednic-teal group-hover:text-white">
        <Icon aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-mednic-navy">{service.title}</h3>
      <p className="mt-3 min-h-12 text-sm leading-6 text-mednic-gray">{service.text}</p>
      <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-mednic-teal" to="/services">
        Learn More <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

function WhyChoose() {
  const rows = [
    {
      title: "24/7 Emergency Response",
      image: featureImages.emergency,
      text: "A dedicated triage team keeps urgent care visible, reachable, and prepared around the clock.",
      points: ["Rapid ambulance intake", "Stroke and chest pain pathways", "Family update coordination", "Specialist handoff"]
    },
    {
      title: "Advanced Diagnostic Equipment",
      image: featureImages.diagnostics,
      text: "Modern imaging and lab services help doctors make precise decisions with less waiting.",
      points: ["MRI and CT imaging", "Digital reporting", "Integrated lab screening", "Same-day consult coordination"]
    }
  ];

  return (
    <section className="section-pad bg-mednic-soft">
      <div className="container-grid">
        <SectionHeading eyebrow="Why Choose MEDNIC" title="Built for fast answers and calm care." />
        <div className="mt-12 space-y-12">
          {rows.map((row, index) => (
            <div key={row.title} className="grid items-center gap-8 lg:grid-cols-2">
              <img
                className={`h-[380px] w-full rounded-xl object-cover shadow-card ${index % 2 ? "lg:order-2" : ""}`}
                src={row.image}
                alt={row.title}
              />
              <div>
                <span className="text-sm font-extrabold text-mednic-teal">0{index + 1}</span>
                <h3 className="mt-2 text-3xl font-extrabold text-mednic-navy">{row.title}</h3>
                <p className="mt-4 leading-7 text-mednic-gray">{row.text}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {row.points.map((point) => (
                    <span key={point} className="inline-flex items-center gap-2 text-sm font-semibold text-mednic-navy">
                      <Check className="text-mednic-teal" size={18} aria-hidden="true" /> {point}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedDoctors() {
  return (
    <section className="section-pad bg-white">
      <div className="container-grid">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Featured Doctors" title="Meet MEDNIC specialists." />
          <Link className="btn-secondary" to="/doctors">
            View All Doctors
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.slice(0, 4).map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

function DoctorCard({ doctor, compact = false }) {
  return (
    <article className="card overflow-hidden transition hover:-translate-y-1 hover:border-mednic-teal">
      <img className="aspect-square w-full object-cover" src={doctor.image} alt={doctor.name} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-mednic-navy">{doctor.name}</h3>
            <p className="mt-1 text-sm font-semibold text-mednic-teal">{doctor.specialty}</p>
          </div>
          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-mednic-teal">
            {doctor.experience}y
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-mednic-gray">
          <span className="inline-flex items-center gap-1">
            <Star className="fill-amber-400 text-amber-400" size={16} aria-hidden="true" /> {doctor.rating} ({doctor.reviews})
          </span>
          <span>{doctor.availability}</span>
        </div>
        {!compact && <p className="mt-3 text-sm text-mednic-gray">{doctor.department}</p>}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link className="btn-secondary px-3 py-2 text-xs" to={`/doctors/${doctor.id}`}>
            Profile
          </Link>
          <Link className="btn-primary px-3 py-2 text-xs" to="/appointments">
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}

function AppointmentStrip() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm({
    resolver: zodResolver(miniBookingSchema),
    defaultValues: { name: "", phone: "", department: "", date: "" }
  });

  const onSubmit = () => {
    setTimeout(() => reset(), 1800);
  };

  return (
    <section className="bg-mednic-navy py-14 text-white">
      <div className="container-grid grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="text-sm font-bold text-mednic-teal">Book in three quick steps</span>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Need care? Start your appointment request.</h2>
          <p className="mt-4 text-white/72">Share the essentials, choose your department, and receive a demo confirmation instantly.</p>
        </div>
        <form className="grid gap-3 rounded-xl bg-white p-4 shadow-float md:grid-cols-5" onSubmit={handleSubmit(onSubmit)}>
          <Field label="Name" error={errors.name?.message}>
            <input className={`field ${errors.name ? "field-error" : ""}`} {...register("name")} />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <input className={`field ${errors.phone ? "field-error" : ""}`} {...register("phone")} />
          </Field>
          <Field label="Department" error={errors.department?.message}>
            <select className={`field ${errors.department ? "field-error" : ""}`} {...register("department")}>
              <option value="">Choose</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Date" error={errors.date?.message}>
            <input min={todayISO()} type="date" className={`field ${errors.date ? "field-error" : ""}`} {...register("date")} />
          </Field>
          <button className="btn-primary self-end" type="submit">
            Submit
          </button>
          {isSubmitSuccessful && <p className="md:col-span-5 text-sm font-semibold text-mednic-green">Demo request confirmed. No data was stored.</p>}
        </form>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-mednic-navy">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-mednic-red">{error}</span>}
    </label>
  );
}

function Testimonials() {
  return (
    <section className="section-pad bg-teal-50">
      <div className="container-grid">
        <SectionHeading centered eyebrow="Patient Testimonials" title="Care stories from MEDNIC patients." />
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3600, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          spaceBetween={20}
          className="mt-10 pb-12"
        >
          {testimonials.map((review) => (
            <SwiperSlide key={review.name}>
              <article className="card h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-mednic-navy font-bold text-white">{review.avatar}</span>
                  <div>
                    <h3 className="font-bold text-mednic-navy">{review.name}</h3>
                    <p className="text-sm text-mednic-gray">{review.date}</p>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 text-amber-400" aria-label={`${review.rating} star review`}>
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} size={17} className="fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 leading-7 text-mednic-gray">{review.text}</p>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

function LatestBlog() {
  return (
    <section className="section-pad bg-white">
      <div className="container-grid">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow="Latest Blog Posts" title="Health tips from MEDNIC teams." />
          <Link className="btn-secondary" to="/blog">
            View All Articles
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post }) {
  return (
    <article className="card overflow-hidden">
      <img className="h-56 w-full object-cover" src={post.image} alt={post.title} />
      <div className="p-5">
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-mednic-teal">{post.category}</span>
        <h3 className="mt-4 text-xl font-bold text-mednic-navy">{post.title}</h3>
        <p className="mt-3 text-sm leading-6 text-mednic-gray">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between gap-3 text-xs text-mednic-gray">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>
        <Link className="mt-5 inline-flex items-center gap-2 font-semibold text-mednic-teal" to="/blog">
          Read More <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function PartnersStrip() {
  const repeated = [...partners, ...partners];
  return (
    <section className="overflow-hidden bg-mednic-soft py-10">
      <div className="container-grid">
        <h2 className="sr-only">Partners and accreditations</h2>
        <div className="flex min-w-max gap-4 marquee md:animate-none md:grid md:min-w-0 md:grid-cols-4 lg:grid-cols-8">
          {repeated.map((partner, index) => (
            <div key={`${partner}-${index}`} className="grid h-20 min-w-44 place-items-center rounded-xl border border-slate-200 bg-white px-4 text-center font-extrabold text-slate-400 grayscale">
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A hospital built around trust, clarity, and modern care." text="MEDNIC combines leading specialists, rigorous quality standards, and patient-friendly digital access." />
      <section className="section-pad bg-white">
        <div className="container-grid grid gap-10 lg:grid-cols-3">
          {[
            ["Mission", "Make high-quality care easier to access, understand, and continue after every visit."],
            ["Vision", "Become Brooklyn's most trusted technology-forward hospital for families and specialists."],
            ["Values", "Safety, compassion, clinical excellence, transparency, and continuous improvement."]
          ].map(([title, text]) => (
            <article key={title} className="card p-7">
              <Award className="text-mednic-teal" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-extrabold text-mednic-navy">{title}</h2>
              <p className="mt-3 leading-7 text-mednic-gray">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid grid items-center gap-10 lg:grid-cols-2">
          <img className="h-[460px] w-full rounded-xl object-cover shadow-card" src={featureImages.hospital} alt="MEDNIC hospital exterior" />
          <div>
            <SectionHeading eyebrow="Achievements" title="35 years of coordinated hospital care." />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["JCI accreditation readiness", "200+ credentialed specialists", "18 clinical departments", "98% patient satisfaction"].map((item) => (
                <div key={item} className="rounded-xl bg-white p-5 font-bold text-mednic-navy shadow-card">
                  <ShieldCheck className="mb-3 text-mednic-teal" aria-hidden="true" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function DepartmentsPage() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(departments[0]);
  const categories = ["All", "Surgical", "Diagnostic", "Specialist", "Emergency"];
  const visible = filter === "All" ? departments : departments.filter((dept) => dept.category === filter);

  return (
    <>
      <PageHero eyebrow="Departments" title="Explore every MEDNIC medical department." text="Filter specialties, review equipment, and open detail panels for department-level care information." />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`focus-ring rounded-full px-4 py-2 text-sm font-bold transition ${
                    filter === category ? "bg-mednic-teal text-white" : "bg-white text-mednic-navy"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-mednic-gray">
              <Filter size={16} aria-hidden="true" /> {visible.length} departments
            </span>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((dept) => {
                const Icon = dept.icon;
                return (
                  <button
                    type="button"
                    key={dept.id}
                    onClick={() => setSelected(dept)}
                    className={`card focus-ring p-6 text-left transition hover:-translate-y-1 hover:border-mednic-teal ${
                      selected.id === dept.id ? "border-mednic-teal" : ""
                    }`}
                  >
                    <Icon className="text-mednic-teal" size={30} aria-hidden="true" />
                    <h2 className="mt-5 text-xl font-bold text-mednic-navy">{dept.name}</h2>
                    <p className="mt-2 text-sm text-mednic-gray">HOD: {dept.hod}</p>
                    <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-mednic-teal">{dept.team} team</span>
                      <span className="rounded-full bg-sky-50 px-3 py-1 text-mednic-sky">{dept.services} services</span>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-2 font-semibold text-mednic-teal">
                      View Department <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
            <aside className="card sticky top-36 h-max p-6">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-mednic-teal">{selected.category}</span>
              <h2 className="mt-4 text-2xl font-extrabold text-mednic-navy">{selected.name}</h2>
              <p className="mt-3 leading-7 text-mednic-gray">{selected.description}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="font-bold text-mednic-navy">Head of Department</dt>
                  <dd className="text-mednic-gray">{selected.hod}</dd>
                </div>
                <div>
                  <dt className="font-bold text-mednic-navy">Equipment</dt>
                  <dd className="text-mednic-gray">{selected.equipment}</dd>
                </div>
              </dl>
              <Link className="btn-primary mt-7 w-full" to="/appointments">
                Book Department Visit
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function DoctorsPage() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [availableToday, setAvailableToday] = useState(false);
  const [sort, setSort] = useState("rating");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return doctors
      .filter((doctor) => doctor.name.toLowerCase().includes(q) || doctor.specialty.toLowerCase().includes(q))
      .filter((doctor) => department === "All" || doctor.department === department)
      .filter((doctor) => !availableToday || doctor.availability === "Today")
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "experience") return b.experience - a.experience;
        return b.rating - a.rating;
      });
  }, [query, department, availableToday, sort]);

  return (
    <>
      <PageHero eyebrow="Doctors" title="Find the right MEDNIC specialist." text="Search by name or specialty, filter by department, and book from real-looking availability signals." />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid">
          <div className="card grid gap-4 p-4 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
            <label>
              <span className="mb-1 block text-sm font-bold text-mednic-navy">Search</span>
              <input className="field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Doctor name or specialty" />
            </label>
            <label>
              <span className="mb-1 block text-sm font-bold text-mednic-navy">Department</span>
              <select className="field" value={department} onChange={(event) => setDepartment(event.target.value)}>
                <option>All</option>
                {[...new Set(doctors.map((doctor) => doctor.department))].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1 block text-sm font-bold text-mednic-navy">Sort</span>
              <select className="field" value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="rating">Rating High-Low</option>
                <option value="name">Name A-Z</option>
                <option value="experience">Experience</option>
              </select>
            </label>
            <label className="flex items-end gap-3 pb-3 font-semibold text-mednic-navy">
              <input className="h-5 w-5 accent-mednic-teal" type="checkbox" checked={availableToday} onChange={(event) => setAvailableToday(event.target.checked)} />
              Available Today
            </label>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function DoctorProfilePage() {
  const { id } = useParams();
  const doctor = doctors.find((item) => item.id === id) || doctors[0];
  return (
    <>
      <section className="bg-mednic-soft py-14">
        <div className="container-grid">
          <Link className="mb-6 inline-flex items-center gap-2 font-semibold text-mednic-teal" to="/doctors">
            <ArrowLeft size={18} aria-hidden="true" /> Back to doctors
          </Link>
          <div className="grid gap-8 lg:grid-cols-[340px_1fr_330px]">
            <img className="h-[420px] w-full rounded-xl object-cover shadow-card" src={doctor.image} alt={doctor.name} />
            <div>
              <span className="eyebrow">{doctor.department}</span>
              <h1 className="text-4xl font-extrabold text-mednic-navy">{doctor.name}</h1>
              <p className="mt-2 text-xl font-semibold text-mednic-teal">{doctor.specialty}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-mednic-gray">
                <span className="rounded-full bg-white px-4 py-2">{doctor.experience} years experience</span>
                <span className="rounded-full bg-white px-4 py-2">{doctor.languages.join(", ")}</span>
                <span className="rounded-full bg-white px-4 py-2">Rating {doctor.rating} / 5</span>
              </div>
              <p className="mt-7 leading-8 text-mednic-gray">{doctor.bio}</p>
              <h2 className="mt-8 text-2xl font-bold text-mednic-navy">Education & Training</h2>
              <ol className="mt-4 space-y-3">
                {doctor.education.map((item) => (
                  <li key={item} className="rounded-xl bg-white p-4 font-semibold text-mednic-navy shadow-sm">
                    {item}
                  </li>
                ))}
              </ol>
              <h2 className="mt-8 text-2xl font-bold text-mednic-navy">Specializations</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {doctor.specializations.map((item) => (
                  <span key={item} className="rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-mednic-teal">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <aside className="card sticky top-36 h-max p-6">
              <h2 className="text-xl font-extrabold text-mednic-navy">Clinic Schedule</h2>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {slots.map((slot) => (
                  <span key={slot} className="rounded-lg bg-mednic-soft px-3 py-2 text-center text-sm font-bold text-mednic-navy">
                    {slot}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-slate-100 pt-6">
                <h3 className="font-bold text-mednic-navy">Patient Reviews</h3>
                <div className="mt-3 flex items-center gap-2 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={17} className="fill-current" aria-hidden="true" />
                  ))}
                  <span className="text-sm font-bold text-mednic-gray">{doctor.reviews}</span>
                </div>
              </div>
              <Link className="btn-primary mt-7 w-full" to="/appointments">
                Book Appointment
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function AppointmentsPage() {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [reference, setReference] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      department: "",
      doctor: "",
      date: "",
      time: "",
      name: "",
      dob: "",
      phone: "",
      email: "",
      reason: "",
      insurance: "",
      notes: ""
    }
  });
  const values = watch();
  const doctorsForDept = doctors.filter((doctor) => !values.department || doctor.department === values.department);

  const nextStep = async () => {
    const stepFields = {
      1: ["department", "doctor"],
      2: ["date", "time"],
      3: ["name", "dob", "phone", "email", "reason"]
    };
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((value) => Math.min(value + 1, 4));
  };

  const onSubmit = () => {
    setReference(`MED-${Math.floor(100000 + Math.random() * 899999)}`);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid">
          <div className="card mx-auto max-w-2xl p-8 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mednic-green text-white">
              <CalendarCheck size={38} aria-hidden="true" />
            </div>
            <h1 className="mt-6 text-3xl font-extrabold text-mednic-navy">Appointment request confirmed</h1>
            <p className="mt-3 text-mednic-gray">Your demo booking reference is {reference}. No real patient data was stored.</p>
            <div className="mt-6 rounded-xl bg-mednic-soft p-5 text-left">
              <p><strong>Patient:</strong> {values.name}</p>
              <p><strong>Department:</strong> {values.department}</p>
              <p><strong>Doctor:</strong> {values.doctor}</p>
              <p><strong>Date and time:</strong> {values.date} at {values.time}</p>
            </div>
            <Link className="btn-primary mt-7" to="/">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero eyebrow="Appointments" title="Book an appointment in four guided steps." text="Choose a department, select a time, add patient details, and confirm your demo request." />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 grid gap-3 md:grid-cols-4">
              {["Department & Doctor", "Date & Time", "Patient Info", "Confirm"].map((label, index) => (
                <div key={label} className={`rounded-xl p-4 text-sm font-bold ${step >= index + 1 ? "bg-mednic-teal text-white" : "bg-white text-mednic-gray"}`}>
                  Step {index + 1}: {label}
                </div>
              ))}
            </div>
            <form className="card p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
              {step === 1 && (
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Department" error={errors.department?.message}>
                    <select className={`field ${errors.department ? "field-error" : ""}`} {...register("department")}>
                      <option value="">Choose department</option>
                      {[...new Set(doctors.map((doctor) => doctor.department))].map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Doctor" error={errors.doctor?.message}>
                    <select className={`field ${errors.doctor ? "field-error" : ""}`} {...register("doctor")}>
                      <option value="">Choose doctor</option>
                      {doctorsForDept.map((doctor) => (
                        <option key={doctor.id} value={doctor.name}>{doctor.name} - {doctor.availability}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              )}
              {step === 2 && (
                <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
                  <Field label="Preferred Date" error={errors.date?.message}>
                    <input min={todayISO()} type="date" className={`field ${errors.date ? "field-error" : ""}`} {...register("date")} />
                  </Field>
                  <Field label="Available Time" error={errors.time?.message}>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {slots.map((slot) => (
                        <label key={slot} className={`focus-within:outline-mednic-teal rounded-xl border p-3 text-center font-bold ${values.time === slot ? "border-mednic-teal bg-teal-50 text-mednic-teal" : "border-slate-200 text-mednic-navy"}`}>
                          <input className="sr-only" type="radio" value={slot} {...register("time")} />
                          {slot}
                        </label>
                      ))}
                    </div>
                  </Field>
                </div>
              )}
              {step === 3 && (
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Patient Name" error={errors.name?.message}>
                    <input className={`field ${errors.name ? "field-error" : ""}`} {...register("name")} />
                  </Field>
                  <Field label="Date of Birth" error={errors.dob?.message}>
                    <input type="date" className={`field ${errors.dob ? "field-error" : ""}`} {...register("dob")} />
                  </Field>
                  <Field label="Phone" error={errors.phone?.message}>
                    <input className={`field ${errors.phone ? "field-error" : ""}`} {...register("phone")} />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <input className={`field ${errors.email ? "field-error" : ""}`} {...register("email")} />
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Reason for Visit" error={errors.reason?.message}>
                      <textarea rows="4" className={`field ${errors.reason ? "field-error" : ""}`} {...register("reason")} />
                    </Field>
                  </div>
                  <Field label="Insurance">
                    <input className="field" {...register("insurance")} placeholder="Optional" />
                  </Field>
                  <Field label="Medical Notes">
                    <input className="field" {...register("notes")} placeholder="Optional" />
                  </Field>
                </div>
              )}
              {step === 4 && (
                <div>
                  <h2 className="text-2xl font-extrabold text-mednic-navy">Review your appointment request</h2>
                  <dl className="mt-6 grid gap-4 md:grid-cols-2">
                    {[
                      ["Department", values.department],
                      ["Doctor", values.doctor],
                      ["Date", values.date],
                      ["Time", values.time],
                      ["Patient", values.name],
                      ["Reason", values.reason]
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-xl bg-mednic-soft p-4">
                        <dt className="text-sm font-bold text-mednic-gray">{label}</dt>
                        <dd className="mt-1 font-semibold text-mednic-navy">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <div className="mt-8 flex flex-wrap justify-between gap-3">
                <button type="button" className="btn-secondary" onClick={() => setStep((value) => Math.max(value - 1, 1))} disabled={step === 1}>
                  Back
                </button>
                {step < 4 ? (
                  <button type="button" className="btn-primary" onClick={nextStep}>
                    Continue
                  </button>
                ) : (
                  <button type="submit" className="btn-primary">
                    Confirm Booking
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Complete medical services under one roof." text="MEDNIC connects diagnostics, specialists, emergency medicine, pharmacy, and preventive care." />
      <ServicesGrid />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid grid gap-6 md:grid-cols-3">
          {["Same-day diagnostics", "Specialist referral pathways", "Family care coordination"].map((item) => (
            <article key={item} className="card p-7">
              <MicroscopeIcon />
              <h2 className="mt-4 text-xl font-bold text-mednic-navy">{item}</h2>
              <p className="mt-3 text-sm leading-6 text-mednic-gray">Designed to reduce friction between consultation, testing, results, and follow-up.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function MicroscopeIcon() {
  return <BadgeCheck className="text-mednic-teal" size={30} aria-hidden="true" />;
}

function BlogPage() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(blogPosts.map((post) => post.category))];
  const visible = category === "All" ? blogPosts : blogPosts.filter((post) => post.category === category);
  return (
    <>
      <PageHero eyebrow="Blog" title="Health tips and MEDNIC news." text="Browse practical articles from clinical teams across departments." />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`focus-ring rounded-full px-4 py-2 text-sm font-bold ${category === item ? "bg-mednic-teal text-white" : "bg-white text-mednic-navy"}`}>
                {item}
              </button>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ resolver: zodResolver(contactSchema), defaultValues: { name: "", email: "", phone: "", subject: "", message: "" } });

  const onSubmit = () => {
    setSent(true);
    setTimeout(() => {
      reset();
      setSent(false);
    }, 2200);
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="Talk with the right MEDNIC team." text="Reach support, patient navigation, media relations, or emergency services quickly." />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form className="card grid gap-5 p-6 md:grid-cols-2 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <Field label="Name" error={errors.name?.message}>
              <input className={`field ${errors.name ? "field-error" : ""}`} {...register("name")} />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input className={`field ${errors.email ? "field-error" : ""}`} {...register("email")} />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input className={`field ${errors.phone ? "field-error" : ""}`} {...register("phone")} />
            </Field>
            <Field label="Subject" error={errors.subject?.message}>
              <select className={`field ${errors.subject ? "field-error" : ""}`} {...register("subject")}>
                <option value="">Choose subject</option>
                <option>General Inquiries</option>
                <option>Patient Support</option>
                <option>Media Relations</option>
              </select>
            </Field>
            <div className="md:col-span-2">
              <Field label="Message" error={errors.message?.message}>
                <textarea rows="5" className={`field ${errors.message ? "field-error" : ""}`} {...register("message")} />
              </Field>
            </div>
            <button className="btn-primary md:col-span-2" type="submit">
              Send Message
            </button>
            {sent && <p className="md:col-span-2 font-semibold text-mednic-green">Demo message sent. No data was stored.</p>}
          </form>
          <aside className="card p-7">
            <h2 className="text-2xl font-extrabold text-mednic-navy">Contact Information</h2>
            <div className="mt-6 space-y-5 text-mednic-gray">
              <ContactLine icon={MapPin} text="Brooklyn, New York" />
              <ContactLine icon={Phone} text="(002) 01061245741" />
              <ContactLine icon={Ambulance} text="Emergency line open 24/7" />
              <ContactLine icon={Mail} text="care@mednic.example" />
              <ContactLine icon={Clock} text="Mon-Fri: 8:00am - 7:00pm" />
            </div>
          </aside>
        </div>
        <div className="container-grid mt-10">
          <iframe
            title="MEDNIC location map"
            className="h-80 w-full rounded-xl border-0 shadow-card"
            loading="lazy"
            src="https://www.google.com/maps?q=Brooklyn%2C%20New%20York&output=embed"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {["General Inquiries", "Patient Support", "Media Relations"].map((item) => (
              <article key={item} className="card p-6">
                <h2 className="text-xl font-bold text-mednic-navy">{item}</h2>
                <p className="mt-3 text-sm leading-6 text-mednic-gray">Dedicated MEDNIC team response for clear next steps.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactLine({ icon: Icon, text }) {
  return (
    <p className="flex items-center gap-3">
      <Icon className="text-mednic-teal" size={20} aria-hidden="true" /> {text}
    </p>
  );
}

function EmergencyPage() {
  return (
    <>
      <PageHero eyebrow="Emergency" title="24/7 emergency care is always visible." text="Use this guide for urgent MEDNIC contact, triage direction, and fast arrival planning." image={featureImages.emergency} />
      <section className="section-pad bg-mednic-soft">
        <div className="container-grid">
          <div className="grid gap-6 md:grid-cols-3">
            {triageCards.map((card) => (
              <article key={card.title} className={`rounded-xl p-7 text-white shadow-card ${card.tone === "red" ? "bg-mednic-red" : card.tone === "teal" ? "bg-mednic-teal" : "bg-mednic-navy"}`}>
                <Ambulance size={32} aria-hidden="true" />
                <h2 className="mt-5 text-2xl font-extrabold">{card.title}</h2>
                <p className="mt-3 leading-7 text-white/85">{card.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="card p-7">
              <h2 className="text-2xl font-extrabold text-mednic-navy">Emergency Hotline</h2>
              <a className="mt-5 flex items-center gap-3 text-3xl font-extrabold text-mednic-red" href="tel:+00201061245741">
                <Phone aria-hidden="true" /> (002) 01061245741
              </a>
              <p className="mt-5 leading-7 text-mednic-gray">The East Wing emergency entrance and ambulance dock are open all day.</p>
            </div>
            <img className="h-80 w-full rounded-xl object-cover shadow-card" src={featureImages.diagnostics} alt="MEDNIC emergency monitoring equipment" />
          </div>
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <section className="section-pad bg-mednic-soft">
      <div className="container-grid text-center">
        <h1 className="text-4xl font-extrabold text-mednic-navy">Page not found</h1>
        <p className="mt-4 text-mednic-gray">That route is not part of the MEDNIC demo sitemap.</p>
        <button type="button" className="btn-primary mt-7" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    </section>
  );
}

export default App;
