'use client';

import Image from 'next/image';
import { ShieldCheck, Star, Truck, Clock, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  { icon: ShieldCheck, label: 'Military-grade Standards' },
  { icon: Star, label: 'Intensive Quality Tests' },
  { icon: Truck, label: 'In-House Manufacturing' },
  { icon: Clock, label: 'Cutting-Edge Technology' },
  { icon: CheckCircle, label: 'Innovative Quality Tests' },
];

export default function RadialFeatures() {
  return (
    <section className="relative py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-secondary mb-12">
          Engineered for Excellence: <br />Quality at Every Step
        </h2>
        <div className="relative w-full h-80">
          {/* center logo */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            {/* logo removed as requested; placeholder text */}
            <span className="text-secondary font-bold">Coretech</span>
          </div>

          {features.map((f, i) => {
            const angle = (i / features.length) * 360 - 90; // start at top
            const radius = 160;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            return (
              <div
                key={i}
                className="absolute flex flex-col items-center w-32"
                style={{ top: `calc(50% + ${y}px)`, left: `calc(50% + ${x}px)` }}
              >
                <f.icon size={24} className="text-primary mb-2" />
                <span className="text-xs text-secondary text-center">{f.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
