'use client';

import { useState } from "react";
import { 
  Search, 
  ChevronRight,
  Filter,
  Download,
  Calendar,
  Clock,
  PackageCheck
} from "lucide-react";
import ordersData from "@/data/orders.json";
import productsData from "@/data/product.json";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(ordersData.orders);
  const [search, setSearch] = useState("");

  const getProductName = (id) => productsData.products.find(p => p.id === id)?.name || "Unknown Product";

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Order Management</h1>
          <p className="text-secondary/40 font-medium">Track, update, and manage incoming patient orders.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download size={18} /> Export CSV</Button>
        </div>
      </div>

      <Card className="p-0 overflow-hidden" hover={false}>
        <div className="p-6 border-b border-medical-border flex items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/40" size={18} />
            <input 
              type="text" 
              placeholder="Search by Order ID or User..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-medical-border bg-slate-50 text-sm focus:outline-primary"
            />
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-sm font-bold text-secondary/40">
                <Filter size={16} /> Filter by Status
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-secondary/40 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Products</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-medical-border">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50 transition-premium cursor-pointer">
                  <td className="px-6 py-4 font-bold text-secondary text-sm">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-secondary">Jane Doe</span>
                      <span className="text-[10px] text-secondary/40">jane@example.com</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      {order.items.map((item, idx) => (
                        <span key={idx} className="text-xs font-medium text-secondary truncate max-w-[150px]">
                          {item.quantity}x {getProductName(item.productId)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={order.status === 'Delivered' ? 'success' : 'warning'}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-secondary text-sm">
                    MK {order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-bold text-secondary">{order.date}</span>
                      <span className="text-[10px] text-secondary/40">10:45 AM</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
