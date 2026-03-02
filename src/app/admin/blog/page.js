'use client';

import { FileText, Plus, Edit, Trash2, Eye, Calendar, Search } from "lucide-react";
import blogData from "@/data/blog.json";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Image from "next/image";

export default function AdminBlogPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Blog Management</h1>
          <p className="text-secondary/40 font-medium">Create and manage education content and news.</p>
        </div>
        <Button><Plus size={18} /> Create Post</Button>
      </div>

      <Card className="p-0 overflow-hidden" hover={false}>
        <div className="p-6 border-b border-medical-border">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/40" size={18} />
            <input type="text" placeholder="Search posts..." className="w-full pl-12 pr-4 py-3 rounded-xl border border-medical-border bg-slate-50 text-sm focus:outline-primary" />
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-secondary/40 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 text-xs">Article</th>
              <th className="px-6 py-4 text-xs">Author</th>
              <th className="px-6 py-4 text-xs">Date</th>
              <th className="px-6 py-4 text-xs">Status</th>
              <th className="px-6 py-4 text-right text-xs">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-medical-border">
            {blogData.posts.map((post) => (
              <tr key={post.id} className="hover:bg-slate-50 transition-premium">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-slate-100 rounded overflow-hidden relative border">
                       <Image src={post.image} alt={post.title} fill className="object-cover" />
                    </div>
                    <span className="font-bold text-secondary text-sm truncate max-w-[200px]">{post.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-secondary/60">{post.author}</td>
                <td className="px-6 py-4 text-sm font-medium text-secondary/40">{post.date}</td>
                <td className="px-6 py-4">
                  <Badge variant="success">Published</Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-secondary/40 transition-premium"><Edit size={16} /></button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-secondary/40 transition-premium"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
