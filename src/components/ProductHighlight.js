'use client';

import Image from 'next/image';
import Button from './ui/Button';

export default function ProductHighlight() {
  return (
    <section className="container mx-auto px-4 py-20 flex flex-col-reverse md:flex-row items-center gap-10">
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-3xl font-bold text-secondary">637 LSO Pro</h2>
        <p className="text-secondary/60">
          Improving lumbar recovery, the 637 LSO Pro includes a smooth compression pulley system with rollers for better adjustability.
        </p>
        <p className="text-secondary/60">
          Our leather easy‑sliding system makes fitting Coretech braces quick and simple.
        </p>
        <div className="flex gap-4">
          <Button variant="outline">Learn more</Button>
          <Button>Order now</Button>
        </div>
      </div>
      <div className="md:w-1/2">
        <Image
          src="/asserts/images/lumbar brace.png"
          alt="637 LSO Pro brace"
          width={600}
          height={400}
          className="object-contain"
        />
      </div>
    </section>
  );
}
