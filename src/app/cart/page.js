'use client';

import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/store/useCart";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCart();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center space-y-6">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-secondary/20">
          <ShoppingBag size={40} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-secondary">Your cart is empty</h2>
          <p className="text-secondary/60">Looks like you haven't added any orthopaedic medical materials yet.</p>
        </div>
        <Link href="/products">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-secondary mb-10">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <Card key={item.id} className="p-4 sm:p-6" hover={false}>
              <div className="flex gap-6 items-center">
                <div className="relative w-24 h-24 bg-slate-50 rounded-xl overflow-hidden shrink-0 border border-medical-border">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    className="object-contain p-2"
                  />
                </div>
                
                <div className="flex-grow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-secondary leading-tight">{item.name}</h3>
                    <p className="text-xs text-secondary/40 font-medium">Ref: MUA-{item.id.padStart(3, '0')}</p>
                    <p className="text-primary font-bold">
                      {item.currency} {item.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center border border-medical-border rounded-lg bg-slate-50 overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-slate-200 transition-premium text-secondary/60"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-bold text-secondary">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-slate-200 transition-premium text-secondary/60"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-red-400 hover:text-red-600 transition-premium"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <Card className="p-8 space-y-6" hover={false}>
            <h2 className="text-xl font-bold text-secondary">Order Summary</h2>
            
            <div className="space-y-4 text-sm font-medium">
              <div className="flex justify-between text-secondary/60">
                <span>Subtotal ({getItemCount()} items)</span>
                <span>MK {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-secondary/60">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
              <div className="h-px bg-slate-100" />
              <div className="flex justify-between text-lg font-bold text-secondary">
                <span>Total</span>
                <span>MK {total.toLocaleString()}</span>
              </div>
            </div>

            <Link href="/checkout" className="block w-full">
              <Button size="lg" className="w-full py-4">
                Proceed to Checkout <ArrowRight size={20} />
              </Button>
            </Link>
          </Card>

          <p className="text-xs text-center text-secondary/40 flex items-center justify-center gap-2">
            Secure Checkout Guaranteed
          </p>
        </div>
      </div>
    </div>
  );
}
