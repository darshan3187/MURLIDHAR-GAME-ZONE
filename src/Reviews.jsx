import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const REVIEWS = [
  {
    name: 'Arjun P.',
    avatar: 'A',
    rating: 5,
    text: 'Best gaming cafe in Rajkot! The PS5 setup is insane — 4K display, DualSense, everything is top quality. Visited with friends and we didn\'t want to leave. Highly recommended!',
    game: 'PS5 Player',
  },
  {
    name: 'Riya Shah',
    avatar: 'R',
    rating: 5,
    text: 'Amazing vibe and super friendly staff. The place is clean, well-maintained and the internet speed is crazy fast. Perfect for online multiplayer sessions. Will definitely come back!',
    game: 'PC Gamer',
  },
  {
    name: 'Meet K.',
    avatar: 'M',
    rating: 5,
    text: 'Murlidhar Game Zone is the real deal. Been following their YouTube journey and seeing it come to life is awesome. Great gaming experience and very affordable pricing!',
    game: 'Xbox Player',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#06000A]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(123,47,190,0.10)_0%,transparent_65%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-purple-400 mb-3">Social Proof</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4">
            WHAT GAMERS <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-300">SAY</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
            <span className="text-white font-bold font-display ml-2">4.8</span>
          </div>
          <p className="text-gray-600 text-sm font-body">Based on Google Reviews</p>
        </motion.div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {REVIEWS.map(({ name, avatar, rating, text, game }) => (
            <motion.div
              key={name}
              variants={fadeUp}
              whileHover={{ y: -4, scale: 1.01 }}
              style={{ willChange: 'transform' }}
              className="bg-[#130020] border border-purple-900/30 rounded-2xl p-6 card-glow transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6 font-body italic">"{text}"</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-700 to-violet-500 flex items-center justify-center text-white font-bold font-display text-sm flex-shrink-0">
                  {avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-purple-500 text-xs font-body">{game}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* YouTube CTA */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.youtube.com/@onestrugglinggamer"
            target="_blank" rel="noopener noreferrer"
            aria-label="Watch our gaming journey on YouTube"
            className="inline-flex items-center gap-2 bg-red-700/20 border border-red-700/40 text-red-400 hover:text-red-300 hover:border-red-500/60 px-6 py-3 rounded-full text-sm font-semibold transition-all font-body"
          >
            ▶ Watch Our Gaming Journey on YouTube
          </a>
        </motion.div>
      </div>
    </section>
  );
}
