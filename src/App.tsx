import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Trophy,
  Target,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Star,
  GraduationCap,
  Clock,
  BarChart3,
  CalendarDays,
  BookMarked,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let rafId: number;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setScrolled(window.scrollY > 50));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(rafId); };
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const links = [
    { name: "Home", to: "home" },
    { name: "Programs", to: "programs" },
    { name: "Results", to: "results" },
    { name: "About", to: "about" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <header>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || menuOpen
          ? "bg-white/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
          }`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="font-display font-bold text-2xl tracking-tight text-primary">
            Ishwar's Sankalp<span className="text-accent-gold">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={`#${link.to}`}
                className="text-sm font-medium text-text-dark/80 hover:text-primary transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-secondary transition-colors btn-pop"
            >
              Admissions Open
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-full text-primary hover:bg-primary/5 transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile sliding menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md border-t border-gray-100"
            >
              <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={`#${link.to}`}
                    onClick={() => setMenuOpen(false)}
                    className="min-h-[44px] flex items-center text-sm font-medium text-text-dark/80 hover:text-primary transition-colors uppercase tracking-wider py-3 border-b border-gray-50 last:border-0"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] mt-3 bg-primary text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-secondary transition-colors text-center btn-pop"
                >
                  Admissions Open
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};


const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/5 to-transparent -z-10" />
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
            Ishwar’s Sankalp Academy
          </div>

          <h1 className="text-5xl lg:text-6xl font-display font-bold leading-[1.1] text-text-dark">
            45 Days to <br />
            <span className="text-primary">Conquer AP &amp; TS EAPCET</span>
          </h1>

          <p className="text-lg text-muted max-w-lg leading-relaxed">
            Elite short-term crash course designed to build concept clarity, exam confidence, and rank performance.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="tel:7997490909"
              className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-secondary transition-all shadow-lg shadow-primary/20 flex items-center gap-2 btn-pop"
              onClick={handleContactClick}
            >
              Enroll Now <ArrowRight className="w-4 h-4" />
            </a>

          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3" aria-label="Students">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-gray-200 overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/student${i}/100/100`}
                    alt={`Student ${i}`}
                    width={40}
                    height={40}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <p className="font-bold text-text-dark">Trusted by Top Rankers</p>
              <p className="text-muted text-xs">Join the elite league</p>
            </div>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative hidden lg:flex items-center justify-center"
        >
          {/* Large Rank Card fills the column */}
          <div className="relative z-10 w-full max-w-lg">
            <div className="absolute inset-0 bg-primary rounded-[2rem] rotate-3 opacity-10 scale-95" />
            <div className="relative bg-white rounded-[2rem] shadow-2xl border border-white/50 p-10 overflow-hidden">
              {/* Card Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-xs font-bold text-accent-gold uppercase tracking-wider mb-1">Bright-Path</p>
                  <h3 className="font-display text-3xl font-bold text-primary">Your Rank Card</h3>
                </div>
                <div className="w-14 h-14 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                  <Trophy className="w-7 h-7" />
                </div>
              </div>

              {/* Stats — 4 rows */}
              <div className="space-y-4">
                {[
                  { bg: "bg-green-50", icon: <CheckCircle2 className="w-5 h-5" />, color: "text-green-700", label: "Concept Clarity", val: "100% Mastery" },
                  { bg: "bg-blue-50", icon: <BarChart3 className="w-5 h-5" />, color: "text-blue-700", label: "Mock Test Score", val: "Top 1%" },
                  { bg: "bg-amber-50", icon: <Target className="w-5 h-5" />, color: "text-amber-700", label: "Rank Trajectory", val: "Improving Daily" },
                  { bg: "bg-purple-50", icon: <GraduationCap className="w-5 h-5" />, color: "text-purple-700", label: "College Target", val: "AU / JNTU / GITAM" },
                ].map((row, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-background rounded-xl">
                    <div className={`w-11 h-11 ${row.bg} rounded-full flex items-center justify-center ${row.color}`}>
                      {row.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted font-medium">{row.label}</p>
                      <p className="font-bold text-text-dark">{row.val}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                <div className="h-2 w-32 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-accent-gold" />
                </div>
                <span className="text-xs font-bold text-primary">Target: <span className="text-accent-gold">AU / JNTU</span></span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const BrightPathMethod = () => {
  const pillars = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Concept Clarity",
      desc: "Master core fundamentals with our rigorous, simplified approach to complex topics."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Daily Practice",
      desc: "Train for the real exam environment with daily mock tests and timed problem solving."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Doubt Support",
      desc: "Never get stuck. Our expert faculty is available round the clock to clear your doubts."
    }
  ];

  return (
    <section id="programs" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">The Methodology</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-3">The Bright-Path Method</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl bg-background border border-gray-100 hover:border-accent-gold/30 hover:shadow-xl hover:shadow-accent-gold/5 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-text-dark mb-3">{pillar.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChoose = () => {
  const features = [
    "Expert Faculty for AP EAPCET & TS EAMCET",
    "Weekly Grand Tests",
    "Personalized Mentoring",
    "Performance Tracking & Progress Reports"
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">Why Sankalp?</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-3 mb-6">
            Excellence is not an act,<br />but a habit.
          </h2>
          <p className="text-muted mb-8 leading-relaxed">
            We don't just teach; we transform students into rankers. Our ecosystem is built on discipline, strategy, and unwavering support.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-1 text-accent-gold">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm font-medium text-text-dark">{feature}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://picsum.photos/seed/classroom/800/600"
              alt="Students studying in Ishwar's Sankalp Academy classroom, Visakhapatnam"
              width={800}
              height={600}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs border border-gray-100">
            <p className="font-display font-bold text-primary text-lg">"The best preparation for tomorrow is doing your best today."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const CrashCourse = () => {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute right-0 top-0 w-96 h-96 bg-accent-gold rounded-full blur-[100px]" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-secondary rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">The Program</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold mt-4 mb-8">45-Day Crash Course</h2>
        <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
          A scientifically designed curriculum to maximize your score in minimum time.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {[
            { label: "Daily Practice", val: "Structured" },
            { label: "Preparation", val: "Exam-Oriented" },
            { label: "Simulation", val: "Mock Env" },
            { label: "Strategy", val: "Rank-Focused" }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors">
              <p className="text-accent-gold text-xs uppercase tracking-wider mb-2">{item.label}</p>
              <p className="text-xl font-bold font-display">{item.val}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FlagshipCourse = () => {
  const highlights = [
    "Complete Syllabus Coverage",
    "Chapter-wise Previous Year Questions",
    "Daily Mock Tests & Analysis",
    "Short-cut Methods for Physics & Maths",
    "Chemistry Memory Techniques",
    "Rank Enhancement Strategy Sessions",
    "One-on-One Doubt Clarification",
  ];

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Label */}
        <div className="pt-20 pb-10 text-center">
          <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">The Flagship Program</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-3">
            45 Days to Conquer AP EAPCET
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            An intensive, high-yield crash course engineered around the exam's most weighted chapters.
          </p>
        </div>
      </div>

      {/* Full-bleed two-panel strip */}
      <div className="grid lg:grid-cols-2">
        {/* Left — cream panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-background px-10 lg:px-20 py-16 flex flex-col justify-center gap-8"
        >
          <span className="inline-flex w-fit items-center px-4 py-1.5 rounded-full border border-primary/20 text-[11px] font-bold text-primary uppercase tracking-widest">
            Flagship Course
          </span>

          <div className="space-y-1">
            <h3 className="font-display font-bold text-4xl lg:text-5xl text-text-dark leading-tight">
              45 Days to Conquer
            </h3>
            <h3 className="font-display font-bold text-4xl lg:text-5xl italic text-primary leading-tight">
              AP EAPCET
            </h3>
          </div>

          <p className="text-muted leading-relaxed max-w-md">
            Focusing on the most weighted chapters, problem-solving techniques, and time management strategies — designed to maximise your rank in minimum time.
          </p>

          <div className="space-y-4">
            {[
              { icon: <CalendarDays className="w-5 h-5" />, label: "Duration", val: "45 Days Intensive" },
              { icon: <Clock className="w-5 h-5" />, label: "Schedule", val: "Daily 6 Hours + Practice" },
              { icon: <BookMarked className="w-5 h-5" />, label: "Material", val: "Comprehensive Study Kit" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-accent-gold shadow-sm shrink-0">
                  {item.icon}
                </div>
                <p className="text-sm text-text-dark">
                  <span className="text-muted">{item.label}: </span>
                  <strong>{item.val}</strong>
                </p>
              </div>
            ))}
          </div>

          <a
            href="tel:7997490909"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white py-4 px-10 rounded-full font-semibold text-sm tracking-wide hover:bg-secondary transition-all shadow-lg shadow-primary/20 w-fit btn-pop"
            onClick={handleContactClick}
          >
            Enroll Now <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Right — dark panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-primary px-10 lg:px-20 py-20 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <p className="text-accent-gold font-bold tracking-widest text-sm uppercase mb-8">Course Highlights</p>
            <ul className="space-y-7">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-5"
                >
                  <div className="w-9 h-9 rounded-full bg-accent-gold/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-accent-gold" />
                  </div>
                  <span className="text-white text-xl font-semibold leading-snug">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          {/* Bottom anchor — fills remaining space naturally */}
          <div className="relative z-10 mt-10 pt-8 border-t border-white/10 flex items-center justify-between">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">Availability</p>
              <p className="text-white font-semibold text-sm">Limited Seats · Admissions Open</p>
            </div>
            <a
              href="tel:7997490909"
              className="text-xs font-bold text-accent-gold border border-accent-gold/40 px-4 py-2 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-colors tracking-wide uppercase btn-pop"
              onClick={handleContactClick}
            >
              Apply
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TargetColleges = () => {
  const colleges = [
    "Andhra University", "JNTU-K", "GITAM", "GVPCE", "ANITS",
    "MVGRCE", "Osmania University", "CBIT", "MGIT", "VNR Vignana Jyothi"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Where Can Bright-Path Take You?</h2>
          <p className="text-muted mt-4">Targeting the most prestigious institutions.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {colleges.map((college, i) => (
            <div key={i} className="group p-6 rounded-xl bg-background border border-gray-100 flex items-center justify-center text-center hover:border-accent-gold/50 hover:shadow-lg transition-all cursor-default">
              <span className="font-medium text-sm text-text-dark group-hover:text-primary transition-colors">{college}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Mentorship = () => {
  return (
    <section className="py-24 bg-background border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-8">
          <div>
            <h3 className="text-2xl font-display font-bold text-primary mb-2">Personalized Mentoring</h3>
            <p className="text-muted">One-on-one guidance to identify strengths and eliminate weaknesses.</p>
          </div>
          <div>
            <h3 className="text-2xl font-display font-bold text-primary mb-2">Performance Tracking</h3>
            <p className="text-muted">Detailed analytics and progress reports after every mock test.</p>
          </div>
          <div>
            <h3 className="text-2xl font-display font-bold text-primary mb-2">Weekly Review</h3>
            <p className="text-muted">Strategic sessions to refine your approach and boost confidence.</p>
          </div>
        </div>
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative w-full max-w-md aspect-square bg-white rounded-full flex items-center justify-center shadow-2xl border border-gray-100 p-12">
            <div className="text-center space-y-2">
              <div className="text-6xl font-display font-bold text-primary">100%</div>
              <div className="text-sm font-bold text-accent-gold uppercase tracking-widest">Focus</div>
              <p className="text-muted text-xs px-8">On your individual growth and rank achievement.</p>
            </div>
            <div className="absolute inset-0 border border-dashed border-gray-300 rounded-full animate-[spin_10s_linear_infinite]" />
          </div>
        </div>
      </div>
    </section>
  );
};

const PowerSection = () => {
  return (
    <section className="py-16 md:py-24 bg-primary flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
          Your Rank. <br />
          Your Seat. <br />
          <span className="text-accent-gold">Your Future.</span>
        </h2>
      </motion.div>
    </section>
  );
};

const Results = () => {
  const stats = [
    { label: "Success Rate", value: "98%" },
    { label: "Top 1000 Ranks", value: "150+" },
    { label: "Avg. Score Increase", value: "40%" },
    { label: "Students Placed", value: "500+" }
  ];

  return (
    <section id="results" className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C6A75E 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">Our Legacy</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mt-4 mb-6">
              Proven Results. <br />
              Year After Year.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Our students consistently secure top ranks in AP EAPCET and TS EAMCET, gaining admission into the most prestigious engineering colleges in the region.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="border-l-2 border-accent-gold pl-6">
                  <p className="text-4xl font-display font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-accent-gold text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-accent-gold/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-xl">What You'll Achieve</h3>
                <GraduationCap className="text-accent-gold w-6 h-6" />
              </div>

              <div className="space-y-6">
                {[
                  { icon: <Target className="w-5 h-5" />, text: "Secure a seat in your dream college", sub: "AU, JNTU, GITAM & more" },
                  { icon: <BarChart3 className="w-5 h-5" />, text: "Score in the top percentile", sub: "With mock-driven preparation" },
                  { icon: <BookOpen className="w-5 h-5" />, text: "Master every chapter", sub: "Physics, Chemistry & Maths" },
                  { icon: <CheckCircle2 className="w-5 h-5" />, text: "Walk in with exam-day confidence", sub: "Backed by our Bright-Path method" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent-gold/15 flex items-center justify-center text-accent-gold shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{item.text}</p>
                      <p className="text-white/50 text-sm">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-center">
                <a href="#contact" className="text-sm font-medium hover:text-accent-gold transition-colors flex items-center justify-center gap-2">
                  Start Your Journey <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">About The Academy</span>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-4 mb-8">
          Discipline. Strategy. Excellence.
        </h2>
        <p className="text-lg text-muted leading-relaxed mb-8">
          At Ishwar’s Sankalp Academy, we believe that every student has the potential to achieve greatness.
          Our philosophy is rooted in concept-driven preparation and performance accountability.
          We don't just prepare you for an exam; we prepare you for a future of academic excellence.
        </p>
        <div className="w-24 h-1 bg-accent-gold mx-auto rounded-full" />
      </div>
    </section>
  );
};

const GetInTouch = () => {
  const contactItems = [
    {
      icon: <Phone className="w-5 h-5 text-accent-gold" />,
      title: "Call Us",
      subtitle: "Speak directly to our admission counselors.",
      lines: ["79974 90909", "79975 90909"],
    },
    {
      icon: <Mail className="w-5 h-5 text-accent-gold" />,
      title: "Email Us",
      subtitle: "Send us your queries anytime.",
      lines: ["edu.sankalpacademy@gmail.com"],
    },
    {
      icon: <MapPin className="w-5 h-5 text-accent-gold" />,
      title: "Visit Campus",
      subtitle: "Experience our learning environment.",
      lines: ["Pandurangapuram, Beside ICICI Bank,", "Visakhapatnam, Andhra Pradesh"],
    },
    {
      icon: <Clock className="w-5 h-5 text-accent-gold" />,
      title: "Office Hours",
      subtitle: "We're here when you need us.",
      lines: ["Mon – Sat: 9:00 AM – 7:00 PM", "Sunday: 10:00 AM – 1:00 PM"],
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle dot pattern matching Results section */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#1a3a2c 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — heading + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-accent-gold font-bold tracking-widest text-xs uppercase">Reach Out</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mt-4 mb-6 leading-tight">
              Get in Touch.
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-8 max-w-md">
              Have questions about admissions, curriculum, or schedules? Our team is ready to help you take the first step toward your rank.
            </p>
            <a
              href="tel:7997490909"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-secondary transition-all shadow-lg shadow-primary/15 btn-pop"
              onClick={handleContactClick}
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </motion.div>

          {/* Right — 2×2 contact cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {contactItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group bg-white border border-gray-100 rounded-2xl p-6 hover:border-accent-gold/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-base text-primary mb-1">{item.title}</h3>
                <p className="text-muted text-xs mb-2">{item.subtitle}</p>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-sm font-medium text-text-dark leading-snug">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="font-display font-bold text-2xl">Ishwar’s Sankalp<span className="text-accent-gold">.</span></h3>
            <p className="text-white/60 text-sm leading-relaxed">
              The premier destination for AP EAPCET & TS EAMCET preparation.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-white/80">
              <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-accent-gold" /> 79974 90909</p>
              <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-accent-gold" /> 79975 90909</p>
              <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-accent-gold" /> edu.sankalpacademy@gmail.com</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Location</h4>
            <p className="text-sm text-white/80 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-accent-gold mt-1 shrink-0" />
              Pandurangapuram, <br />Beside ICICI Bank, <br />Visakhapatnam
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Admissions</h4>
            <p className="text-sm text-white/60 mb-4">Limited seats available for the upcoming batch.</p>
            <button
              onClick={(e) => handleContactClick(e as unknown as Parameters<typeof handleContactClick>[0])}
              className="bg-accent-gold text-primary font-bold px-6 py-3 rounded-full text-sm hover:bg-white transition-colors w-full btn-pop"
            >
              Apply Now
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Ishwar’s Sankalp Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ─── Contact Modal ───────────────────────────────────────────────────────────
const ContactModal = ({ onClose }: { onClose: () => void }) => (
  <AnimatePresence>
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative z-10 bg-primary rounded-3xl shadow-2xl p-8 w-full max-w-sm text-white overflow-hidden"
      >
        {/* Decorative glow */}
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-accent-gold/15 rounded-full blur-2xl pointer-events-none" />

        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <p className="text-accent-gold font-bold tracking-widest text-xs uppercase mb-2">Get in Touch</p>
        <h2 className="font-display text-2xl font-bold mb-6">Reach Our Team</h2>

        {/* Phone */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
          <p className="text-white/50 text-xs uppercase tracking-wider mb-2">Call Us</p>
          <a
            href="tel:7997490909"
            className="flex items-center gap-3 text-white font-bold text-lg hover:text-accent-gold transition-colors"
          >
            <div className="w-9 h-9 bg-accent-gold/20 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-accent-gold" />
            </div>
            79974 90909
          </a>
          <a
            href="tel:7997590909"
            className="flex items-center gap-3 text-white/80 font-semibold text-base hover:text-accent-gold transition-colors mt-3"
          >
            <div className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-white/40" />
            </div>
            79975 90909
          </a>
        </div>

        {/* Email */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
          <p className="text-white/50 text-xs uppercase tracking-wider mb-2">Email Us</p>
          <a
            href="mailto:edu.sankalpacademy@gmail.com"
            className="flex items-center gap-3 text-white/90 font-medium text-sm hover:text-accent-gold transition-colors break-all"
          >
            <div className="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-white/40" />
            </div>
            edu.sankalpacademy@gmail.com
          </a>
        </div>

        {/* CTA */}
        <a
          href="tel:7997490909"
          className="btn-pop flex items-center justify-center gap-2 bg-accent-gold text-primary font-bold px-6 py-4 rounded-full text-sm hover:bg-white transition-colors w-full"
        >
          <Phone className="w-4 h-4" /> Call Now — 79974 90909
        </a>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

// Helper: open dialer on mobile, modal on desktop
const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
  const isMobile = window.innerWidth < 768 || "ontouchstart" in window;
  if (!isMobile) {
    e.preventDefault();
    window.dispatchEvent(new Event("openContact"));
  }
  // On mobile: tel: href fires naturally
};

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const handler = () => setContactOpen(true);
    window.addEventListener("openContact", handler);
    return () => window.removeEventListener("openContact", handler);
  }, []);

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = contactOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [contactOpen]);

  return (
    <div className="antialiased bg-background text-text-dark font-body selection:bg-primary selection:text-white">
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      <Navbar />
      <main id="main-content">
        <Hero />
        <BrightPathMethod />
        <WhyChoose />
        <CrashCourse />
        <FlagshipCourse />
        <TargetColleges />
        <Mentorship />
        <PowerSection />
        <Results />
        <About />
        <GetInTouch />
      </main>
      <Footer />
    </div>
  );
}
