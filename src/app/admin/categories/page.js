'use client';

import { Tags, Plus, MoreHorizontal, LayoutGrid } from "lucide-react";
import productsData from "@/data/product.json";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function AdminCategoriesPage() {
  const categories = [...new Set(productsData.products.map(p => p.category))];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Categories & Brands</h1>
          <p className="text-secondary/40 font-medium">Organize your product catalog for better navigation.</p>
        </div>
        <Button><Plus size={18} /> New Category</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <Card key={i} className="p-6 space-y-4" hover={false}>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <LayoutGrid size={24} />
              </div>
              <button className="p-2 text-secondary/20 hover:text-secondary"><MoreHorizontal size={20} /></button>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary">{cat}</h3>
              <p className="text-sm font-medium text-secondary/40">
                {productsData.products.filter(p => p.category === cat).length} Products
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
               <Badge variant="default" className="text-[10px]">Active</Badge>
               <Badge variant="default" className="text-[10px]">Show in Menu</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
