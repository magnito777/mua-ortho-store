'use client';

import Button from './ui/Button';
import { Box, ShoppingCart, PenTool } from 'lucide-react';

const cards = [
  {
    title: 'Get Your Free Sample',
    desc: 'Try for free our braces! For businesses and professionals only.',
    icon: Box,
    button: { label: 'Send Request', href: '/contact' },
  },
  {
    title: 'Buy Our Braces Now',
    desc: 'You can find all of them on the Vive Health Business Portal.',
    icon: ShoppingCart,
    button: { label: 'Order Now', href: '/order' },
  },
  {
    title: 'Customize Your Logo',
    desc: 'Get your logo in some of our braces with embroidery or imprinting!',
    icon: PenTool,
    button: { label: 'Check It Out', href: '/custom-logo' },
  },
];

export default function ActionCards() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-secondary mb-12">Take Action</h2>
        <div className="flex flex-col md:flex-row gap-8">
          {cards.map((c, i) => (
            <div key={i} className="flex-1 bg-white border border-medical-border rounded-2xl p-6 text-center space-y-4 shadow-sm">
              <c.icon size={40} className="text-primary mx-auto" />
              <h3 className="font-semibold text-secondary text-lg">{c.title}</h3>
              <p className="text-secondary/60 text-sm">{c.desc}</p>
              <Button size="sm" onClick={() => window.location.href = c.button.href}>{c.button.label}</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
