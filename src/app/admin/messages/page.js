'use client';

import { MessageSquare, Mail, Phone, Calendar, Search, Reply } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function AdminMessagesPage() {
  const messages = [
    { id: 1, name: "John Phiri", email: "john@phiri.com", content: "I am looking for a specific size of knee brace. Do you have XL in stock?", date: "2024-03-02", status: "unread" },
    { id: 2, name: "Maria Zuka", email: "maria@zuka.mw", content: "When can I expect delivery for order ORD-002?", date: "2024-03-01", status: "read" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-secondary">Contact Messages</h1>
        <p className="text-secondary/40 font-medium">Inquiries and support requests from customers.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {messages.map((msg) => (
          <Card key={msg.id} className={cn("p-6 flex flex-col md:flex-row gap-6", msg.status === 'unread' ? "border-l-4 border-l-primary" : "")} hover={false}>
            <div className="flex-grow space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h3 className="font-bold text-secondary text-lg">{msg.name}</h3>
                  <Badge variant={msg.status === 'unread' ? 'primary' : 'default'}>{msg.status}</Badge>
                </div>
                <span className="text-xs font-medium text-secondary/40 flex items-center gap-1">
                  <Calendar size={14} /> {msg.date}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm font-medium text-secondary/60">
                <span className="flex items-center gap-1"><Mail size={16} /> {msg.email}</span>
              </div>
              <p className="text-sm text-secondary/80 leading-relaxed italic">
                "{msg.content}"
              </p>
            </div>
            <div className="shrink-0 flex md:flex-col justify-end gap-2">
              <Button size="sm" variant="primary"><Reply size={16} /> Reply</Button>
              <Button size="sm" variant="outline">Archive</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}
