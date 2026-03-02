'use client';

import { useState } from "react";
import { useCart } from "@/store/useCart";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);
  const total = getTotal();

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="container mx-auto px-4 py-32 text-center space-y-6 animate-in fade-in duration-700">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-500">
          <CheckCircle2 size={50} />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-bold text-secondary">Order Placed Successfully!</h2>
          <p className="text-secondary/60 max-w-md mx-auto">
            Thank you for choosing MUA Orthopaedic Store. Your order is being processed and will be delivered shortly.
          </p>
        </div>
        <Link href="/products">
          <Button size="lg">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link href="/products">
          <Button variant="outline">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/cart" className="inline-flex items-center gap-2 text-secondary/60 hover:text-primary transition-premium font-medium mb-10">
        <ArrowLeft size={18} /> Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Shipping Form */}
        <div className="space-y-8">
          <h1 className="text-3xl font-bold text-secondary">Shipping Information</h1>
          <form className="space-y-6" onSubmit={handlePlaceOrder}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary/70">First Name</label>
                <input required type="text" className="w-full p-3 rounded-xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary/70">Last Name</label>
                <input required type="text" className="w-full p-3 rounded-xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="Doe" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary/70">Email Address</label>
              <input required type="email" className="w-full p-3 rounded-xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="jane@example.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary/70">Delivery Address</label>
              <textarea required rows="3" className="w-full p-3 rounded-xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="123 Medical Way, Blantyre"></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary/70">Region</label>
              <select className="w-full p-3 rounded-xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium">
                <option>Southern Region</option>
                <option>Central Region</option>
                <option>Northern Region</option>
              </select>
            </div>

            <div className="pt-4">
              <Button type="submit" size="lg" className="w-full py-5 text-xl">
                Place Order (MK {total.toLocaleString()})
              </Button>
            </div>
          </form>
        </div>

        {/* Order Summary Mini */}
        <div className="lg:pl-10">
          <Card className="p-8 space-y-6 bg-slate-50" hover={false}>
            <h2 className="text-xl font-bold text-secondary">Order Review</h2>
            <div className="space-y-4 overflow-y-auto max-h-[400px] pr-2">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-white border border-medical-border rounded flex items-center justify-center text-[10px] font-bold">
                      {item.quantity}
                    </span>
                    <span className="font-medium text-secondary">{item.name}</span>
                  </div>
                  <span className="font-bold">MK {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-slate-200" />
            <div className="flex justify-between text-xl font-bold text-secondary">
              <span>Grand Total</span>
              <span>MK {total.toLocaleString()}</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
