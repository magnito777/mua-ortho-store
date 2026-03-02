import Image from "next/image";
import { Shield, Users, Heart, Award } from "lucide-react";
import Button from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="bg-secondary text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
          <Image src="/asserts/images/logo.png" alt="Logo Watermark" fill className="object-contain" />
        </div>
        <div className="container mx-auto px-4 relative z-10 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold">Pioneering Orthopaedic <br /><span className="text-primary">Excellence</span> in Malawi</h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            MUA Orthopaedic Store is dedicated to providing premium medical materials that empower individuals to regain their mobility and live life to the fullest.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative h-[500px] rounded-[2rem] overflow-hidden border border-medical-border medical-shadow">
          <Image src="/asserts/orthbussness.png" alt="Our Store" fill className="object-cover" />
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-secondary">Our Mission</h2>
            <p className="text-lg text-secondary/60 leading-relaxed">
              To be the leading provider of high-quality, clinical-grade orthopaedic solutions in the region, bridging the gap between medical necessity and accessible health products.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {[
              { icon: Shield, title: "Quality", desc: "Premium medical standards" },
              { icon: Users, title: "Community", desc: "Supporting local health" },
              { icon: Heart, title: "Care", desc: "Patient-first approach" },
              { icon: Award, title: "Ethics", desc: "Transparent & Professional" },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <item.icon size={22} />
                </div>
                <h4 className="font-bold text-secondary">{item.title}</h4>
                <p className="text-xs text-secondary/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Products", value: "100+" },
            { label: "Happy Clients", value: "10k+" },
            { label: "Specialists", value: "12" },
            { label: "Branches", value: "3" },
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-1">
              <div className="text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm font-bold text-secondary/40 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
