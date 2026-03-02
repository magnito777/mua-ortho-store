'use client';

import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, ShoppingCart } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

export default function ProductCard({ product }) {
  return (
    <Card className="group flex flex-col h-full">
      <Link href={`/products/${product.id}`} className="block relative h-64 bg-slate-50 overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill
          className="object-contain p-6 group-hover:scale-110 transition-premium"
        />
        {product.stock < 5 && (
          <div className="absolute top-2 left-2">
            <Badge variant="warning">Only {product.stock} left</Badge>
          </div>
        )}
      </Link>
      
      <div className="p-5 flex flex-col flex-grow space-y-3">
        <div className="flex justify-between items-start gap-2">
          <Badge variant="primary" className="text-[10px] uppercase tracking-wider">{product.category}</Badge>
          <div className="flex items-center gap-1 text-accent">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-semibold">{product.rating}</span>
          </div>
        </div>

        <Link href={`/products/${product.id}`} className="block group-hover:text-primary transition-premium">
          <h3 className="font-bold text-secondary leading-snug line-clamp-2 min-h-[3rem]">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-secondary/60 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          <div className="flex flex-col">
            <span className="text-xs text-secondary/40 font-medium">Price</span>
            <span className="text-lg font-bold text-secondary">
              {product.currency} {product.price.toLocaleString()}
            </span>
          </div>
          <Button variant="secondary" size="sm" className="h-10 w-10 p-0 rounded-full">
            <ShoppingCart size={18} />
          </Button>
        </div>
      </div>
    </Card>
  );
}
