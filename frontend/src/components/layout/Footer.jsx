import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border-color">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-3xl font-serif luxury-heading tracking-wider">PRAYUJ</span>
              <p className="text-xs tracking-[0.3em] text-text-muted uppercase mt-1">Hotel & Resort</p>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Experience unparalleled luxury and comfort at Prayuj Hotel. Where every stay becomes an unforgettable memory.
            </p>
            <div className="flex gap-4 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-border-color flex items-center justify-center text-text-muted hover:border-accent hover:text-accent transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-wider uppercase text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/rooms', 'Our Rooms'], ['/#about', 'About Us'], ['/#contact', 'Contact'], ['/auth/login', 'Sign In']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-text-secondary hover:text-accent text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-wider uppercase text-sm">Services</h4>
            <ul className="space-y-3 text-text-secondary text-sm">
              {['Fine Dining', 'Spa & Wellness', 'Conference Rooms', 'Airport Transfer', 'Concierge Service', 'Swimming Pool'].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-wider uppercase text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-text-secondary text-sm">
                <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                <span>123 Luxury Avenue, Mumbai, Maharashtra 400001, India</span>
              </li>
              <li className="flex gap-3 text-text-secondary text-sm">
                <Phone size={16} className="text-accent shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-3 text-text-secondary text-sm">
                <Mail size={16} className="text-accent shrink-0" />
                <span>info@prayujhotel.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-divider" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-text-muted text-sm">
          <p>© {new Date().getFullYear()} Prayuj Hotel & Resort. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
