'use client';

import { useParams } from "next/navigation";
import Image from "next/image";
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingCart, ArrowLeft } from "lucide-react";
import productsData from "@/data/product.json";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/store/useCart";
import Link from "next/link";
import { useMemo } from "react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const addItem = useCart((state) => state.addItem);
  
  const product = useMemo(() => 
    productsData.products.find(p => p.id === id), 
  [id]);

  const relatedProducts = useMemo(() => 
    productsData.products
      .filter(p => p.category === product?.category && p.id !== id)
      .slice(0, 4),
  [product, id]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link href="/products">
          <Button variant="outline" className="mt-4">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      <Link href="/products" className="inline-flex items-center gap-2 text-secondary/60 hover:text-primary transition-premium font-medium">
        <ArrowLeft size={20} /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative h-[500px] w-full bg-slate-50 rounded-3xl overflow-hidden border border-medical-border">
            <Image 
              src={product.image} 
              alt={product.name} 
              fill
              className="object-contain p-12"
              priority
            />
          </div>
          {/* Mock Thumbnails */}
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-24 rounded-xl border-2 transition-premium bg-slate-50 flex items-center justify-center p-2 cursor-pointer ${i === 1 ? "border-primary" : "border-transparent hover:border-slate-200"}`}>
                <Image src={product.image} alt={product.name} width={60} height={60} className="object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="primary">{product.category}</Badge>
              <Badge variant="default" className="bg-slate-100">{product.brand}</Badge>
            </div>
            <h1 className="text-4xl font-bold text-secondary leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "" : "text-slate-300"} />
                ))}
                <span className="ml-2 text-sm font-bold text-secondary">{product.rating}</span>
              </div>
              <span className="text-sm text-secondary/40 font-medium">(120+ Reviews)</span>
            </div>
            <div className="text-3xl font-bold text-primary">
              {product.currency} {product.price.toLocaleString()}
            </div>
            <p className="text-secondary/70 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4">
              <Button size="lg" className="flex-grow py-4" onClick={() => addItem(product)}>
                <ShoppingCart size={20} /> Add to Cart
              </Button>
              <Button variant="outline" size="lg" className="p-4">
                <Star size={20} />
              </Button>
            </div>
            <p className="text-xs text-center text-secondary/40 font-medium italic">
              * Delivery available across all regions in Malawi within 24-48 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
            {[
              { icon: ShieldCheck, title: "1-Year Warranty", desc: "Full medical coverage" },
              { icon: Truck, title: "Region-wide Delivery", desc: "Free on orders over MK 500k" },
              { icon: RefreshCw, title: "14-Day Returns", desc: "Hassle-free exchange" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 space-y-2">
                <item.icon size={20} className="text-primary" />
                <h4 className="text-xs font-bold text-secondary">{item.title}</h4>
                <p className="text-[10px] text-secondary/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="space-y-8 pt-10">
        <h2 className="text-2xl font-bold text-secondary">You May Also Need</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
