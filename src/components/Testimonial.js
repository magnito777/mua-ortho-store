'use client';

import { User } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-secondary mb-8">Expert opinions</h2>
        <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md space-y-4">
          <div className="flex flex-col items-center gap-2">
            <User size={48} className="text-primary" />
            <span className="font-semibold text-secondary">Dr. Donatello Dunham</span>
            <span className="text-xs text-secondary/60">Premier Foot Specialists</span>
          </div>
          <blockquote className="text-secondary/70 italic">“We often will prescribe the Walker Boots, which are a really good quality. We are really impressed with the pricing; they have some of the best prices in the industry. We are also impressed with the fact that they offer value discounts not to mention free shipping. So we’ve been really impressed with them and plan to use them for into the future.”</blockquote>
        </div>
      </div>
    </section>
  );
}
