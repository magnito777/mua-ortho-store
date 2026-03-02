'use client';

import { useMemo } from "react";
import { User, Package, Settings, LogOut, ChevronRight, MapPin, Mail, Phone } from "lucide-react";
import usersData from "@/data/users.json";
import ordersData from "@/data/orders.json";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function ProfilePage() {
  const user = usersData.users[1]; // Mocking Jane Doe
  const userOrders = useMemo(() => ordersData.orders.filter(o => o.userId === user.id), [user]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Profile Sidebar */}
        <div className="w-full md:w-80 space-y-6">
          <Card className="p-8 text-center space-y-4" hover={false}>
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
              <User size={48} />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-secondary">{user.name}</h2>
              <p className="text-sm text-secondary/40 font-medium">{user.email}</p>
            </div>
            <Badge variant="primary">{user.role}</Badge>
            
            <div className="pt-6 space-y-2">
              <Button variant="outline" className="w-full justify-start gap-3">
                <Settings size={18} /> Account Settings
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-red-50 hover:text-red-600">
                <LogOut size={18} /> Logout
              </Button>
            </div>
          </Card>

          <Card className="p-6 space-y-4" hover={false}>
            <h3 className="font-bold text-secondary">Saved Info</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-secondary/60">
                <MapPin size={16} className="text-primary" />
                <span>Blantyre, Malawi</span>
              </div>
              <div className="flex items-center gap-3 text-secondary/60">
                <Phone size={16} className="text-primary" />
                <span>+265 999 000 111</span>
              </div>
            </div>
          </Card>

          {user.role === 'admin' && (
            <Link href="/admin">
              <Button variant="secondary" className="w-full mt-4">Go to Admin Dashboard</Button>
            </Link>
          )}
        </div>

        {/* Content */}
        <div className="flex-grow space-y-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-secondary flex items-center gap-3">
              <Package className="text-primary" /> Order History
            </h2>
            
            <div className="space-y-4">
              {userOrders.map((order) => (
                <Card key={order.id} className="p-6" hover={false}>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-secondary">{order.id}</span>
                        <Badge variant={order.status === 'Delivered' ? 'success' : 'warning'}>{order.status}</Badge>
                      </div>
                      <p className="text-xs text-secondary/40 font-medium">Placed on {order.date}</p>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-secondary/40 font-medium">Total Amount</p>
                        <p className="font-bold text-secondary">MK {order.total.toLocaleString()}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="p-2">
                        <ChevronRight size={20} />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
              {userOrders.length === 0 && (
                <div className="py-12 text-center text-secondary/40">
                  No orders found.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
