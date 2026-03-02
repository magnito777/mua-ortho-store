import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  Package, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity
} from "lucide-react";
import Card from "@/components/ui/Card";
import productsData from "@/data/product.json";
import ordersData from "@/data/orders.json";
import usersData from "@/data/users.json";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Revenue", value: "MK 1,240,000", change: "+12.5%", trend: "up", icon: TrendingUp },
    { label: "Active Orders", value: ordersData.orders.length, change: "+3.2%", trend: "up", icon: ShoppingCart },
    { label: "Total Customers", value: usersData.users.length, change: "+8.1%", trend: "up", icon: Users },
    { label: "Stock Units", value: productsData.products.reduce((acc, p) => acc + p.stock, 0), change: "-2.4%", trend: "down", icon: Package },
  ];

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-secondary">Dashboard Overview</h1>
          <p className="text-secondary/40 font-medium">Welcome back, here's what's happening today.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-medical-border text-sm font-bold text-secondary/60 flex items-center gap-2">
          <Activity size={16} className="text-primary" /> System Online
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="p-6 space-y-4" hover={false}>
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-secondary">
                <stat.icon size={24} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                stat.trend === 'up' ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
              )}>
                {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-secondary/40 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-3xl font-bold text-secondary">{stat.value}</h3>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity Mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-8 space-y-6" hover={false}>
          <h2 className="text-xl font-bold text-secondary">Recent Orders</h2>
          <div className="space-y-4">
            {ordersData.orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-medical-border">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-xs">
                    OD
                  </div>
                  <div>
                    <p className="font-bold text-secondary">{order.id}</p>
                    <p className="text-xs text-secondary/40">{order.date}</p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="font-bold text-secondary">MK {order.total.toLocaleString()}</p>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-8 space-y-6" hover={false}>
          <h2 className="text-xl font-bold text-secondary">Inventory Alerts</h2>
          <div className="space-y-4">
            {productsData.products.filter(p => p.stock < 10).map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-50 text-red-500 rounded flex items-center justify-center">
                    <Package size={16} />
                  </div>
                  <span className="text-sm font-medium text-secondary truncate w-32">{p.name}</span>
                </div>
                <span className="text-xs font-bold text-red-500">{p.stock} left</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}
