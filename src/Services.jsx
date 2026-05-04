import { motion } from 'framer-motion';
import { Tv2, Monitor, Gamepad2, Wifi, Coffee, Headphones, Crown } from 'lucide-react';

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const SERVICES = [
  {
    icon: Tv2,
    title: 'PS5 Gaming',
    desc: 'Experience Sony PlayStation 5 in stunning 4K with the latest titles — FIFA, GTA, God of War & more.',
    tags: ['4K Display', 'DualSense'],
    popular: true,
  },
  {
    icon: Monitor,
    title: 'PC Gaming',
    desc: 'High-performance gaming PCs with top-tier specs for competitive gaming, esports, and trending PC titles.',
    tags: ['High FPS', 'Mechanical KB'],
    popular: false,
  },
  {
    icon: Gamepad2,
    title: 'Xbox Gaming',
    desc: 'Dive into the Xbox ecosystem with Game Pass titles, Halo, Forza and the full Xbox controller experience.',
    tags: ['Game Pass', 'Surround Sound'],
    popular: false,
  },
  {
    icon: Headphones,
    title: 'Private Booths',
    desc: 'Reserve a private gaming booth for an immersive solo or duo session with premium peripherals.',
    tags: ['Bookable', 'Privacy'],
    popular: false,
  },
  {
    icon: Wifi,
    title: 'High-Speed WiFi',
    desc: 'Blazing fast internet throughout the zone — no lag, no excuses. Perfect for online multiplayer battles.',
    tags: ['Low Latency', 'Unlimited'],
    popular: false,
  },
  {
    icon: Coffee,
    title: 'Snacks & Drinks',
    desc: 'Fuel your gaming sessions with cold drinks, snacks and refreshments available right at the counter.',
    tags: ['Cold Drinks', 'Snacks'],
    popular: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#06000A]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(123,47,190,0.12)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-purple-400 mb-3">What We Offer</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4">
            LEVEL UP YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-300">EXPERIENCE</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm lg:text-base font-body">
            Every setup built for peak performance. Every session built for pure enjoyment.
          </p>
        </motion.div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map(({ icon: Icon, title, desc, tags, popular }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -4, scale: 1.01 }}
              style={{ willChange: 'transform' }}
              className="relative bg-[#130020] border border-purple-900/30 rounded-2xl p-6 card-glow transition-all duration-300 group cursor-pointer"
            >
              {popular && (
                <div className="absolute -top-3 left-6 bg-gradient-to-r from-purple-600 to-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Crown className="w-3 h-3" /> Most Popular
                </div>
              )}
              <div className="w-12 h-12 rounded-xl bg-purple-900/40 border border-purple-800/40 flex items-center justify-center mb-4 group-hover:bg-purple-800/50 transition-colors">
                <Icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-display text-base font-bold text-white mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 font-body">{desc}</p>
              <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <span key={tag} className="bg-purple-950/60 border border-purple-800/30 text-purple-400 text-xs px-2 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
