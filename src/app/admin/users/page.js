'use client';

import { Users, Mail, Shield, MoreVertical, Search, UserPlus } from "lucide-react";
import usersData from "@/data/users.json";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-secondary">User Management</h1>
          <p className="text-secondary/40 font-medium">Control user access and assign administrative roles.</p>
        </div>
        <Button><UserPlus size={18} /> Add User</Button>
      </div>

      <Card className="p-0 overflow-hidden" hover={false}>
         <div className="p-6 border-b border-medical-border">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/40" size={18} />
            <input type="text" placeholder="Search by name or email..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-medical-border bg-slate-50 text-sm focus:outline-primary" />
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-secondary/40 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-medical-border">
            {usersData.users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-premium">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xs uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <span className="font-bold text-secondary text-sm">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-secondary/60 font-medium">{user.email}</td>
                <td className="px-6 py-4">
                  <Badge variant={user.role === 'admin' ? 'primary' : 'default'}>{user.role}</Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-secondary/40 hover:text-primary transition-premium">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
