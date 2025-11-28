import React, { useState } from 'react';
import { Logo } from './Logo';
import { Button } from './Button';
import { Menu, X } from 'lucide-react';
import { NavLink } from '../types';

const links: NavLink[] = [
  { label: 'Benefits', href: '#benefits' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full max-w-7xl mx-auto px-4 py-6 flex items-center justify-between relative z-50">
      {/* Logo */}
      <div className="flex-shrink-0">
        <Logo />
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            className="font-sans font-semibold text-black hover:text-gray-600 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* CTA Button Desktop */}
      <div className="hidden md:block">
        <a href="#waitlist">
          <Button variant="primary" size="sm" className="text-sm font-bold px-5 py-2.5">
            Join Waitlist
          </Button>
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
      </button>

      {/* Mobile Nav Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b-2 border-black shadow-neo p-6 flex flex-col gap-4 md:hidden animate-in slide-in-from-top-5">
          {links.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="font-sans font-bold text-xl text-black hover:text-brand-yellow transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#waitlist" onClick={() => setIsMobileMenuOpen(false)}>
            <Button variant="primary" fullWidth>
              Join Waitlist
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
};