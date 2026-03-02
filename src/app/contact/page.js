import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-20 space-y-20">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h1 className="text-5xl font-bold text-secondary">Get in Touch</h1>
        <p className="text-xl text-secondary/60">
          Have questions about our products or need help with an order? Our team of specialists is here to assist you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          {[
            { icon: Phone, title: "Phone", detail: "+265 888 123 456", label: "Call us Mon-Fri, 8am-5pm" },
            { icon: Mail, title: "Email", detail: "info@muaortho.com", label: "We reply within 24 hours" },
            { icon: MapPin, title: "Location", detail: "Central Business District, Blantyre", label: "Visit our main showroom" },
          ].map((item, i) => (
             <Card key={i} className="p-8 space-y-4" hover={false}>
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <item.icon size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-secondary/40 uppercase tracking-wider">{item.title}</h3>
                  <p className="text-lg font-bold text-secondary">{item.detail}</p>
                  <p className="text-xs text-secondary/60 font-medium">{item.label}</p>
                </div>
             </Card>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <Card className="p-10 md:p-16 h-full" hover={false}>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary/70">Full Name</label>
                <input required type="text" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="Your Name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-secondary/70">Email Address</label>
                <input required type="email" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="your@email.com" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-secondary/70">Subject</label>
                <input required type="text" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="How can we help?" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-secondary/70">Message</label>
                <textarea required rows="5" className="w-full p-4 rounded-2xl border border-medical-border bg-slate-50 focus:outline-primary transition-premium" placeholder="Write your message here..."></textarea>
              </div>
              <div className="md:col-span-2 pt-4">
                <Button size="lg" className="w-full md:w-auto px-12 py-5">
                  Send Message <Send size={20} />
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
