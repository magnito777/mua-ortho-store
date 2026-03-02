'use client';

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const router = useRouter();

  // prefetch pages on mount
  React.useEffect(() => {
    router.prefetch('/products');
    router.prefetch('/about');
  }, [router]);

  return (
    <section className="relative bg-[#E5F7F5] overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-32 flex flex-col md:flex-row items-center">
        {/* text column */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-sm font-bold uppercase text-primary tracking-wider">
            Advanced
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold text-secondary leading-tight">
            <span className="block">ORTH<span className="text-primary">O</span>PEDIC</span>
            <span className="block">SOLUTIONS</span>
          </h1>
          <p className="text-lg text-secondary/70 max-w-lg">
            For Healthcare Professionals Precision‑Designed Braces for Enhanced Patient Care
          </p>
          <div className="flex gap-4">
            <Button size="lg" onClick={() => router.push('/products')}>
              See all the products <ArrowRight size={20} />
            </Button>
          </div>
          <div className="flex items-center gap-1 text-sm text-secondary/60 mt-4">
            <span>01</span>
            <span>/</span>
            <span>05</span>
          </div>
        </div>
        {/* image column */}
        <div className="md:w-1/2 mt-10 md:mt-0 relative">
          <Image
            src="/asserts/HERO.png"
            alt="Brand hero"
            width={700}
            height={700}
            className="object-contain mx-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}