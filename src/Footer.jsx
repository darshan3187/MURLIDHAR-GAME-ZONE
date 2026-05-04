import { Gamepad2, Phone, Mail, MapPin } from 'lucide-react';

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

const QUICK_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing',  href: '#pricing' },
  { label: 'Reviews',  href: '#reviews' },
  { label: 'Contact',  href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative bg-[#06000A] border-t border-purple-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-violet-400 flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-sm font-bold text-white tracking-wider leading-tight">
                MURLIDHAR<br /><span className="text-purple-400 text-xs">GAME ZONE</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed font-body mb-6">
              Rajkot's premier gaming cafe. PS5, Xbox, PC — all under one roof. Built for gamers. Fueled by passion.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/murlidhar_game_zone_rajkot"
                target="_blank" rel="noopener noreferrer"
                aria-label="Instagram page"
                className="w-9 h-9 rounded-lg bg-purple-900/30 border border-purple-800/30 flex items-center justify-center text-pink-400 hover:text-pink-300 hover:bg-purple-900/60 transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@onestrugglinggamer"
                target="_blank" rel="noopener noreferrer"
                aria-label="YouTube channel"
                className="w-9 h-9 rounded-lg bg-purple-900/30 border border-purple-800/30 flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-purple-900/60 transition-all"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-purple-400 mb-5">Quick Links</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={e => { e.preventDefault(); scrollTo(l.href); }}
                    className="text-gray-500 hover:text-purple-300 text-sm font-body transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-purple-400 mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-500 text-sm font-body leading-relaxed">
                  First Floor, Savan Signet, Raiya Rd,<br />Rajkot, Gujarat 360005
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-purple-500 flex-shrink-0" />
                <a href="tel:+919979548743" className="text-gray-500 hover:text-purple-300 text-sm font-body transition-colors">
                  +91 99795 48743
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-500 flex-shrink-0" />
                <a href="mailto:murlidhargamezone@gmail.com" className="text-gray-500 hover:text-purple-300 text-sm font-body transition-colors break-all">
                  murlidhargamezone@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-purple-900/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-xs font-body text-center sm:text-left">
            © {year} Murlidhar Game Zone, Rajkot. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs font-body">
            Built with ❤️ for gamers
          </p>
        </div>
      </div>
    </footer>
  );
}
