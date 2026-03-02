'use client';

import { useState } from "react";
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Eye,
  ArrowUpDown
} from "lucide-react";
import productsData from "@/data/product.json";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState(productsData.products);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Product Management</h1>
          <p className="text-secondary/40 font-medium">Manage your inventory, prices, and classifications.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus size={20} /> Add New Product
        </Button>
      </div>

      <Card className="p-0 overflow-hidden" hover={false}>
        <div className="p-6 border-b border-medical-border flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/40" size={18} />
            <input 
              type="text" 
              placeholder="Search by product name..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-medical-border bg-slate-50 text-sm focus:outline-primary"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
              <ArrowUpDown size={16} /> Sort By
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-secondary/40 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-medical-border">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-premium">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg overflow-hidden shrink-0 border border-medical-border">
                        <Image src={p.image} alt={p.name} width={40} height={40} className="object-contain" />
                      </div>
                      <span className="font-bold text-secondary text-sm">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="default" className="text-[10px]">{p.category}</Badge>
                  </td>
                  <td className="px-6 py-4 font-bold text-secondary text-sm">
                    {p.currency} {p.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    <span className={p.stock < 10 ? "text-red-500 font-bold" : "text-secondary"}>{p.stock}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={p.stock > 0 ? "success" : "warning"}>
                      {p.stock > 0 ? "In Stock" : "Out of Stock"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg text-secondary/40 hover:text-primary transition-premium">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg text-secondary/40 hover:text-red-500 transition-premium">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-medical-border flex justify-between items-center text-sm text-secondary/40">
          <span>Page 1 of 5</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Prev</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>

      {/* Add Product Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Orthopaedic Product">
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }}>
          <div className="space-y-4">
             <div className="space-y-2">
                <label className="text-sm font-bold text-secondary/70">Product Name</label>
                <input required type="text" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="e.g. Compression Ankle Sleeve" />
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary/70">Category</label>
                  <select className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium">
                    <option>Supports</option>
                    <option>Mobility</option>
                    <option>Medical Equipment</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary/70">Price (MK)</label>
                  <input required type="number" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="45,000" />
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-sm font-bold text-secondary/70">Description</label>
                <textarea rows="3" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="Product details..."></textarea>
             </div>
          </div>
          <div className="flex gap-4 pt-4">
            <Button variant="outline" className="flex-grow" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button className="flex-grow">Create Product</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
