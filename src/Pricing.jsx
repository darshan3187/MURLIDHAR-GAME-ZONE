import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const PLANS = [
  {
    name: 'Basic',
    price: '₹30',
    per: '/ 30 min',
    color: 'from-gray-800 to-gray-900',
    border: 'border-gray-700/40',
    cta: 'Get Started',
    highlight: false,
    features: [
      'PC Gaming Station',
      'Standard Monitor',
      'High-Speed WiFi',
      'Basic Headset',
      'Snack Counter Access',
    ],
  },
  {
    name: 'Standard',
    price: '₹60',
    per: '/ 30 min',
    color: 'from-purple-900 to-violet-900',
    border: 'border-purple-500/60',
    cta: 'Most Popular',
    highlight: true,
    features: [
      'PS5 / Xbox Station',
      '4K Gaming Display',
      'High-Speed WiFi',
      'Premium Headset',
      'DualSense Controller',
      'Snack Counter Access',
    ],
  },
  {
    name: 'Premium',
    price: '₹100',
    per: '/ 30 min',
    color: 'from-yellow-900/60 to-orange-900/40',
    border: 'border-yellow-600/50',
    cta: 'Go Premium',
    highlight: false,
    features: [
      'Private Gaming Booth',
      'PS5 + 4K OLED Display',
      'Dedicated High-Speed WiFi',
      'Noise-Cancelling Headset',
      'DualSense Controller',
      'Complimentary Drink',
      'Priority Booking',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0014] to-[#06000A]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(123,47,190,0.12)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-purple-400 mb-3">Pricing</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4">
            PICK YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-300">PLAN</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm lg:text-base font-body">
            Flexible sessions for casual players and hardcore gamers alike.
          </p>
        </motion.div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center"
        >
          {PLANS.map(({ name, price, per, color, border, cta, highlight, features }) => (
            <motion.div
              key={name}
              variants={fadeUp}
              whileHover={{ y: -4, scale: 1.01 }}
              style={{ willChange: 'transform' }}
              className={`relative bg-gradient-to-b ${color} border ${border} rounded-2xl p-6 lg:p-8 transition-all duration-300
                ${highlight ? 'md:scale-105 shadow-2xl shadow-purple-900/50 z-10' : ''}`}
            >
              {highlight && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="bg-gradient-to-r from-purple-600 to-violet-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    ⭐ Best Value
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-display text-base font-bold text-white mb-1">{name}</h3>
                <div className="flex items-end gap-1">
                  <span className="font-display text-3xl font-black text-white">{price}</span>
                  <span className="text-gray-400 text-sm mb-1 font-body">{per}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300 font-body">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${highlight ? 'bg-purple-600' : 'bg-purple-900/60'}`}>
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <motion.a
                href="tel:+919979548743"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                aria-label={`Book ${name} plan`}
                className={`block text-center py-3 rounded-full font-bold text-sm transition-all duration-300 min-h-[44px] leading-relaxed hover:shadow-purple-500/30
                  ${highlight
                    ? 'bg-gradient-to-r from-purple-600 to-violet-500 text-white shadow-lg shadow-purple-900/50'
                    : 'border border-purple-700/50 text-purple-300 hover:bg-purple-900/30'}`}
              >
                {cta}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center text-gray-600 text-xs mt-8 font-body"
        >
          * Prices are approximate. Call us at <a href="tel:+919979548743" className="text-purple-500 hover:text-purple-400">+91 99795 48743</a> for exact rates and group packages.
        </motion.p>
      </div>
    </section>
  );
}
