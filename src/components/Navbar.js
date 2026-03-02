'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { useCart } from "@/store/useCart";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const itemCount = useCart((state) => state.getItemCount());

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Custom Logo", href: "/custom-logo" },
    { name: "Resources", href: "/resources" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">MUA</span>
            <span className="text-2xl font-light text-secondary">Ortho</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-secondary/70 hover:text-primary transition-premium font-medium text-sm"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/order" className="ml-4">
              <button className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-primary-dark transition-premium">
                Order Now
              </button>
            </Link>
          </div>

          {/* Search & Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-secondary/70 hover:text-primary transition-premium">
              <Search size={20} />
            </button>
            <Link href="/cart" className="p-2 text-secondary/70 hover:text-primary transition-premium relative">
              <ShoppingCart size={20} />
              {/* always include badge element to keep server/client HTML consistent */}
              <span className={
                `absolute top-0 right-0 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold 
                ${itemCount === 0 ? 'invisible' : ''}`
              }>
                {itemCount}
              </span>
            </Link>
            <Link href="/profile" className="hidden sm:block p-2 text-secondary/70 hover:text-primary transition-premium">
              <User size={20} />
            </Link>
            <button 
              className="md:hidden p-2 text-secondary/70"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-medical-border p-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-secondary/70 hover:text-primary transition-premium font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/profile" className="flex items-center gap-2 text-secondary/70 font-medium py-2">
              <User size={20} /> Profile
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
