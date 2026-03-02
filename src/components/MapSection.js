'use client';

export default function MapSection() {
  // simple SVG of US map with example points
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-secondary text-center mb-8">Don't Wait<br/>Get Your Braces Fast</h2>
        <div className="relative w-full h-64 bg-slate-200 flex items-center justify-center">
          <span className="text-secondary/40">[US map placeholder]</span>
        </div>
        <div className="text-center mt-8">
          <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-premium">Order Now</button>
        </div>
      </div>
    </section>
  );
}
