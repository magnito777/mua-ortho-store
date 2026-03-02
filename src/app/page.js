import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import productsData from "@/data/product.json";
import Hero from "@/components/Hero";
import RadialFeatures from "@/components/RadialFeatures";
import ProductHighlight from "@/components/ProductHighlight";
import ActionCards from "@/components/ActionCards";
import Testimonial from "@/components/Testimonial";
import MapSection from "@/components/MapSection";
import AttentionBar from "@/components/AttentionBar";

export default function Home() {
  const featuredProducts = productsData.products.filter(p => p.featured).slice(0, 4);

  const categories = [
    { name: "Supports & Braces", image: "/asserts/brace1.png", count: "12 Products", href: "/categories/supports" },
    { name: "Mobility Aids", image: "/asserts/images/Walking Frame.png", count: "8 Products", href: "/categories/mobility" },
    { name: "Medical Equipment", image: "/asserts/images/BP Machine (Manual).png", count: "15 Products", href: "/categories/equipment" },
  ];

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section */}
      <Hero />

      {/* Recovery highlight section */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Image
              src="/asserts/images/brace1.png"
              alt="Patient using brace"
              width={400}
              height={400}
              className="object-cover rounded-xl"
            />
            <Image
              src="/asserts/images/Walking Frame.png"
              alt="Back brace view"
              width={400}
              height={400}
              className="object-cover rounded-xl"
            />
          </div>
          <div className="md:w-1/2 space-y-4">
            <h2 className="text-3xl font-bold text-secondary">Enhancing Recovery</h2>
            <p className="text-secondary/60">
              At Coretech we create high‑quality orthopaedic bracing for those at any stage of a healing process, with an emphasis on innovation.
            </p>
            <ul className="list-disc list-inside text-secondary/60 space-y-1">
              <li>Coretech is a Vive Health brand.</li>
              <li>Vive Health is a leading manufacturer with over 800 DME products and 10 years on the market.</li>
              <li>Served to over 4,000 businesses worldwide.</li>
            </ul>
            <Button variant="outline">Learn more</Button>
          </div>
        </div>
      </section>

      {/* Product highlight section */}
      <ProductHighlight />

      {/* Category band */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 space-y-8">
          <h2 className="text-3xl font-bold text-center">Braces for every extremity</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: "Arm & Elbow" },
              { icon: "Back Braces" },
              { icon: "Foot & Ankle" },
              { icon: "Hand & Wrist" },
              { icon: "Knee & Leg" },
            ].map((cat, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                  {/* placeholder circle for icon */}
                  <span className="text-xs">Icon</span>
                </div>
                <span className="text-sm">{cat.icon}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" className="text-white border-white">See all the products</Button>
          </div>
        </div>
      </section>

      {/* Radial features section (engineering) */}
      <RadialFeatures />

      {/* Action cards */}
      <ActionCards />

      {/* Testimonial */}
      <Testimonial />

      {/* Map section */}
      <MapSection />

      {/* Attention bar */}
      <AttentionBar />

      {/* Categories */}
      <section className="container mx-auto px-4 space-y-10">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-secondary">Browse Categories</h2>
            <p className="text-secondary/60">Find the right support for your specific needs</p>
          </div>
          <Link href="/categories" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <Link key={i} href={cat.href}>
              <Card className="group relative h-64 overflow-hidden" hover={false}>
                <Image 
                  src={cat.image} 
                  alt={cat.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-premium"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white space-y-1">
                  <h3 className="text-xl font-bold">{cat.name}</h3>
                  <p className="text-sm opacity-80">{cat.count}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-secondary">Featured Products</h2>
            <p className="text-secondary/60">Our most recommended orthopaedic solutions for effective recovery and support.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group">
                <div className="relative h-64 bg-slate-100 flex items-center justify-center overflow-hidden">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    width={200} 
                    height={200} 
                    className="object-contain group-hover:scale-110 transition-premium"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="primary">{product.category}</Badge>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-secondary group-hover:text-primary transition-premium leading-tight">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 text-accent">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-semibold">{product.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-secondary">
                      {product.currency} {product.price.toLocaleString()}
                    </span>
                    <Button variant="ghost" size="sm" className="p-2 rounded-full h-10 w-10">
                      <ArrowRight size={18} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center pt-8">
            <Link href="/products">
              <Button size="lg" variant="outline">Browse All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-[2rem] p-12 md:p-20 relative overflow-hidden text-white flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 max-w-xl space-y-6">
            <h2 className="text-4xl font-bold leading-tight">Expert Consulting for Your Recovery Path</h2>
            <p className="text-white/80 text-lg">
              Not sure what you need? Speak with our specialists to find the right orthopaedic equipment for your journey.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100">
              Book a Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
