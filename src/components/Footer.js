import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">MUA</span>
              <span className="text-2xl font-light text-white">Ortho</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium orthopaedic medical materials and mobility aids. Commitment to your health and mobility.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-primary-light transition-premium"><Facebook size={20} /></a>
              <a href="#" className="hover:text-primary-light transition-premium"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary-light transition-premium"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/products" className="hover:text-primary transition-premium">Store</Link></li>
              <li><Link href="/categories" className="hover:text-primary transition-premium">Categories</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-premium">Health Blog</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-premium">About Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/contact" className="hover:text-primary transition-premium">Contact Us</Link></li>
              <li><Link href="/shipping" className="hover:text-primary transition-premium">Shipping Policy</Link></li>
              <li><Link href="/returns" className="hover:text-primary transition-premium">Returns & Refunds</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-premium">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Blantyre, Malawi</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+265 888 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span>info@muaortho.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MUA Orthopaedic Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
