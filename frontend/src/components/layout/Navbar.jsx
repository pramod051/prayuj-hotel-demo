'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled || !isHome ? 'bg-secondary/95 backdrop-blur-md shadow-lg border-b border-border-color' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-2xl font-serif luxury-heading tracking-wider">PRAYUJ</span>
            <span className="text-xs tracking-[0.3em] text-text-secondary uppercase">Hotel & Resort</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`text-sm tracking-wider uppercase transition-colors hover:text-accent ${pathname === link.href ? 'text-accent' : 'text-text-secondary'}`}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors">
                  <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center">
                    <User size={16} className="text-accent" />
                  </div>
                  <span className="text-sm">{user.name?.split(' ')[0]}</span>
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 mt-2 w-48 bg-secondary border border-border-color rounded-lg shadow-card overflow-hidden">
                      <Link href="/profile" onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-colors">
                        <User size={14} /> My Profile
                      </Link>
                      {isAdmin && (
                        <Link href="/admin/dashboard" onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-colors">
                          <LayoutDashboard size={14} /> Admin Panel
                        </Link>
                      )}
                      <button onClick={() => { logout(); setDropdownOpen(false); }}
                        className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut size={14} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="text-sm text-text-secondary hover:text-white transition-colors">Sign In</Link>
                <Link href="/auth/register" className="btn-gold text-sm px-5 py-2 rounded">Book Now</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-t border-border-color">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                  className="block text-text-secondary hover:text-accent py-2 transition-colors">{link.label}</Link>
              ))}
              <div className="pt-3 border-t border-border-color space-y-2">
                {user ? (
                  <>
                    <Link href="/profile" onClick={() => setMenuOpen(false)} className="block text-text-secondary hover:text-white py-2">My Profile</Link>
                    {isAdmin && <Link href="/admin/dashboard" onClick={() => setMenuOpen(false)} className="block text-text-secondary hover:text-white py-2">Admin Panel</Link>}
                    <button onClick={() => { logout(); setMenuOpen(false); }} className="block text-red-400 py-2">Logout</button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/login" onClick={() => setMenuOpen(false)} className="block text-text-secondary hover:text-white py-2">Sign In</Link>
                    <Link href="/auth/register" onClick={() => setMenuOpen(false)} className="block btn-gold text-center py-2 rounded">Register</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
