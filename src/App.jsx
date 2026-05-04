import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Gamepad2, Star, MapPin, Phone, Mail,
  ChevronDown, Trophy, Users, Clock,
  Wifi, Coffee, Shield, Check, MessageCircle, Headphones, Crown, Tv2, Monitor
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

/* Inline Instagram SVG (not in this lucide-react version) */
const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);
import Services from './Services';
import Pricing  from './Pricing';
import Reviews  from './Reviews';
import Contact  from './Contact';
import Footer   from './Footer';

/* ─── ANIMATION VARIANTS ────────────────────────────── */
const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

/* ─── NAVBAR ─────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing',  href: '#pricing' },
  { label: 'Reviews',  href: '#reviews' },
  { label: 'Contact',  href: '#contact' },
];

function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href)).filter(Boolean);
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id); }),
      { threshold: 0.35 }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const nav = (href) => { setOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md bg-black/75 border-b border-purple-900/40' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#home" onClick={e => { e.preventDefault(); nav('#home'); }} aria-label="Go to home" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-violet-400 flex items-center justify-center shadow-lg shadow-purple-800/40">
            <Gamepad2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xs sm:text-sm font-black text-white tracking-wider leading-tight">
            MURLIDHAR<br/><span className="text-purple-400 text-[10px]">GAME ZONE</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); nav(l.href); }} aria-label={`Go to ${l.label}`}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${active === l.href ? 'text-purple-300 bg-purple-900/40' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <motion.a href="tel:+919979548743" aria-label="Call to book"
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          className="hidden md:flex items-center gap-2 bg-gradient-to-r from-purple-700 to-violet-600 hover:from-purple-600 hover:to-violet-500 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-purple-900/40 transition-all min-h-[44px]">
          <Phone className="w-4 h-4" /> Book Now
        </motion.a>

        <button onClick={() => setOpen(!open)} aria-label="Toggle menu"
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-purple-900/30 text-white">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-xl border-t border-purple-900/30 overflow-hidden">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); nav(l.href); }}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${active === l.href ? 'text-purple-300 bg-purple-900/40' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                  {l.label}
                </a>
              ))}
              <a href="tel:+919979548743" className="block mt-2 text-center bg-gradient-to-r from-purple-700 to-violet-600 text-white px-4 py-3 rounded-xl font-bold text-sm">
                📞 Call to Book
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─── HERO ───────────────────────────────────────────── */
function Hero() {
  const words = ["RAJKOT'S", 'ULTIMATE', 'GAMING', 'ARENA'];
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#06000A] via-[#0D0014] to-[#06000A]" />
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute inset-0 hero-grid opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(123,47,190,0.18)_0%,transparent_70%)]" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-purple-700/10 blur-3xl animate-float" style={{ willChange: 'transform' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-violet-600/8 blur-3xl animate-float" style={{ animationDelay: '-3s', willChange: 'transform' }} />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-purple-900/40 border border-purple-700/50 rounded-full px-4 py-2 text-xs font-semibold text-purple-300 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> OPEN NOW &nbsp;·&nbsp; PS5 &nbsp;·&nbsp; XBOX &nbsp;·&nbsp; PC GAMING
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="visible" className="mb-6">
          {words.map((word, i) => (
            <motion.span key={i} variants={fadeUp}
              className={`block font-serif text-4xl sm:text-6xl lg:text-8xl font-medium leading-tight tracking-normal italic
                ${i === 2 ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 neon-glow not-italic font-black tracking-tighter' : 'text-white'}`}>
              {word}
            </motion.span>
          ))}
        </motion.div>

        <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.5 }}
          className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-xl mx-auto mb-8 sm:mb-10 font-body leading-relaxed px-4 sm:px-0">
          Step into the zone. Play PS5, Xbox &amp; PC titles in a premium setup built for gamers — on Raiya Road, Rajkot.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full px-4 sm:px-0">
          <motion.a href="tel:+919979548743" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            aria-label="Call to book a gaming session"
            className="flex items-center gap-2 bg-gradient-to-r from-purple-700 via-violet-600 to-purple-700 text-white px-8 py-4 rounded-full font-bold text-base shadow-xl shadow-purple-900/50 hover:shadow-purple-500/30 transition-all duration-300 min-h-[44px]">
            <Phone className="w-5 h-5" /> Book a Session
          </motion.a>
          <motion.a href="https://wa.me/919979548743" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} aria-label="WhatsApp us"
            className="flex items-center gap-2 border border-purple-600/60 text-purple-300 hover:text-white hover:bg-purple-900/20 hover:border-purple-400 px-8 py-4 rounded-full font-bold text-base backdrop-blur-sm transition-all duration-300 min-h-[44px]">
            <MessageCircle className="w-5 h-5" /> WhatsApp Us
          </motion.a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-2 text-purple-500">
          <span className="text-xs tracking-widest uppercase font-body">Scroll to explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ANIMATED COUNTER ───────────────────────────────── */
function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          setCount(Math.floor(current));
          if (current >= target) clearInterval(timer);
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return [count, ref];
}

/* ─── STATS BAR ──────────────────────────────────────── */
function StatItem({ value, suffix, label, icon: Icon }) {
  const [count, ref] = useCounter(value);
  return (
    <div ref={ref} className="flex flex-col items-center gap-1 px-4 py-5">
      <div className="flex items-center gap-1">
        {Icon && <Icon className="w-4 h-4 text-purple-400" />}
        <span className="counter-num text-2xl sm:text-3xl font-black">{count}{suffix}</span>
      </div>
      <span className="text-gray-600 text-xs tracking-wide uppercase font-body">{label}</span>
    </div>
  );
}

function StatsBar() {
  return (
    <motion.section variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
      className="bg-[#0D0014] border-y border-purple-900/30">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-purple-900/20">
        <StatItem value={39000} suffix="+" label="Instagram Followers" icon={Users}   />
        <StatItem value={4}     suffix="+"  label="Game Platforms"      icon={Gamepad2}/>
        <StatItem value={100}   suffix="+"  label="Daily Gamers"        icon={Trophy}  />
        <StatItem value={13}    suffix="hr" label="Open Daily"          icon={Clock}   />
      </div>
    </motion.section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#06000A] to-[#0D0014]" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-purple-800/8 blur-3xl" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Image */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-700/20 to-violet-600/10 blur-xl" />
              <div className="relative rounded-3xl overflow-hidden border border-purple-800/40 card-glow bg-[#130020]">
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80&fm=webp"
                  alt="Murlidhar Game Zone gaming lounge interior with PS5 and premium gaming setups in Rajkot"
                  width={800} height={600} loading="lazy"
                  className="w-full h-80 object-cover opacity-80" />
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md border border-purple-700/50 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-violet-400 flex items-center justify-center">
                      <Gamepad2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold font-display">MURLIDHAR GAME ZONE</p>
                      <p className="text-purple-400 text-xs font-body">Rajkot's #1 Gaming Cafe</p>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}
                style={{ willChange: 'transform' }}
                className="absolute -top-6 -right-6 bg-[#1A002B] border border-purple-700/50 rounded-2xl px-4 py-3 shadow-xl shadow-purple-900/30">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-bold font-display text-sm">4.8 ★</span>
                </div>
                <p className="text-gray-500 text-xs font-body">Google Rated</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="w-full lg:w-1/2">
            <motion.span variants={fadeUp} className="inline-block text-xs font-bold tracking-widest uppercase text-purple-400 mb-3">Our Story</motion.span>
            <motion.h2 variants={fadeUp} className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4 sm:mb-6 leading-tight">
              FROM ZERO TO<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-300">DREAM SETUP</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 font-body">
              Murlidhar Game Zone was born from a real gamer's journey — the grind, the hustle, the love for gaming. Located in the heart of Rajkot on Raiya Road, we built a premium space where every detail is designed for the ultimate player experience.
            </motion.p>
            <motion.p variants={fadeUp} className="text-gray-500 text-sm leading-relaxed mb-8 font-body">
              Catch us daily on <a href="https://www.youtube.com/@onestrugglinggamer" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors">@onestrugglinggamer</a> for PS5 gameplay, shorts, and live streams every night at 10 PM — documenting the real journey from zero to dream gaming zone.
            </motion.p>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: Shield,     text: 'Premium PS5 Setup' },
                { icon: Wifi,       text: 'High-Speed Internet' },
                { icon: Headphones, text: 'Gaming Headsets' },
                { icon: Coffee,     text: 'Snacks & Beverages' },
              ].map(({ icon: Icon, text }) => (
                <motion.div key={text} variants={fadeUp}
                  className="flex items-center gap-2 bg-[#130020] border border-purple-900/30 rounded-xl px-3 py-2.5">
                  <div className="w-7 h-7 rounded-lg bg-purple-900/40 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-purple-400" />
                  </div>
                  <span className="text-gray-300 text-xs font-medium font-body">{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── ROOT APP ───────────────────────────────────────── */
export default function App() {
  return (
    <div className="bg-[#06000A] text-white font-body">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-900/50 to-transparent" />
        <About />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-900/50 to-transparent" />
        <Services />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-900/50 to-transparent" />
        <Pricing />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-900/50 to-transparent" />
        <Reviews />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-900/50 to-transparent" />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
