import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';

const YoutubeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.phone) return;
    const msg = `Hi! I'm ${form.name} (${form.phone}). ${form.message}`;
    window.open(`https://wa.me/919979548743?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0014] to-[#06000A]" />
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-purple-900/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-purple-400 mb-3">Get In Touch</span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4">
            VISIT THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-violet-300">ZONE</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm font-body">
            Walk in or book in advance. We're open daily and ready to level up your day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Info Side */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: MapPin, label: 'Address',
                content: 'First Floor, Savan Signet, Raiya Rd, opp. Tulsi Supermarket, Radhika Park, Rajkot, Gujarat 360005',
                href: 'https://maps.google.com/?q=Murlidhar+Game+Zone+Rajkot',
                link: 'Get Directions',
              },
              { icon: Phone, label: 'Phone',  content: '+91 99795 48743',              href: 'tel:+919979548743',                    link: 'Call Now'   },
              { icon: Mail,  label: 'Email',  content: 'murlidhargamezone@gmail.com',  href: 'mailto:murlidhargamezone@gmail.com',    link: 'Send Email' },
              { icon: Clock, label: 'Hours',  content: 'Monday – Sunday: 10:00 AM – 11:00 PM', href: null, link: null },
            ].map(({ icon: Icon, label, content, href, link }) => (
              <div key={label} className="flex items-start gap-4 bg-[#130020] border border-purple-900/30 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-purple-900/40 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-purple-400 text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-gray-300 text-sm font-body leading-relaxed">{content}</p>
                  {href && (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="text-purple-500 hover:text-purple-400 text-xs font-semibold mt-1 inline-block transition-colors">
                      {link} →
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex gap-3 flex-wrap">
              <a href="https://www.instagram.com/murlidhar_game_zone_rajkot" target="_blank" rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="flex items-center gap-2 bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-800/30 text-pink-400 hover:text-pink-300 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all">
                <InstagramIcon className="w-4 h-4" /> @murlidhar_game_zone
              </a>
              <a href="https://www.youtube.com/@onestrugglinggamer" target="_blank" rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="flex items-center gap-2 bg-red-900/20 border border-red-800/30 text-red-400 hover:text-red-300 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all">
                <YoutubeIcon className="w-4 h-4" /> YouTube
              </a>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-purple-900/30 h-48">
              <iframe
                title="Murlidhar Game Zone location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.0!2d70.754!3d22.290!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMurlidhar+Game+Zone!5e0!3m2!1sen!2sin!4v1000000000000"
                width="100%" height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
                allowFullScreen loading="lazy"
              />
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="bg-[#130020] border border-purple-900/30 rounded-2xl p-6 lg:p-8 card-glow"
          >
            <h3 className="font-display text-lg font-bold text-white mb-6">Send Us a Message</h3>
            <div className="space-y-4">
              {[
                { name: 'name',  placeholder: 'Your Name',       type: 'text'  },
                { name: 'phone', placeholder: 'Phone Number',     type: 'tel'   },
                { name: 'email', placeholder: 'Email (optional)', type: 'email' },
              ].map(f => (
                <input key={f.name}
                  type={f.type} name={f.name} value={form[f.name]}
                  onChange={handleChange} placeholder={f.placeholder} aria-label={f.placeholder}
                  className="w-full bg-black/40 border border-purple-900/40 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-purple-600 focus:outline-none transition-colors font-body min-h-[44px]"
                />
              ))}
              <textarea
                name="message" value={form.message} onChange={handleChange}
                placeholder="Your message or booking request..." aria-label="Message" rows={4}
                className="w-full bg-black/40 border border-purple-900/40 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:border-purple-600 focus:outline-none transition-colors resize-none font-body"
              />
              <motion.div
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={handleSubmit} role="button" tabIndex={0} aria-label="Send via WhatsApp"
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-700 to-emerald-700 hover:from-green-600 hover:to-emerald-600 text-white py-3.5 rounded-full font-bold text-sm cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-green-900/40 min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                {sent ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
              </motion.div>
              <p className="text-gray-600 text-xs text-center font-body">
                Or call: <a href="tel:+919979548743" className="text-purple-500 hover:text-purple-400 font-semibold">+91 99795 48743</a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
