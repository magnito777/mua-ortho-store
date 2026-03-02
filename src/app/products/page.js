'use client';

import { useState, useMemo } from "react";
import { Search, Filter, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/product.json";
import Button from "@/components/ui/Button";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");

  const categories = ["All", ...new Set(productsData.products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return productsData.products
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                             p.description.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || p.category === category;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [search, category, sortBy]);

  return (
    <div className="container mx-auto px-4 py-12 space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-secondary">Our Products</h1>
          <p className="text-secondary/60">Explore our premium range of orthopaedic solutions.</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary/40" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-medical-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-premium bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Filters & Sorting */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white border border-medical-border rounded-2xl medical-shadow">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-premium shrink-0 ${
                category === cat 
                  ? "bg-primary text-white" 
                  : "bg-slate-50 text-secondary/70 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-2 text-sm font-medium text-secondary/70">
            <SlidersHorizontal size={16} />
            <select 
              className="bg-transparent focus:outline-none cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          
          <div className="h-6 w-px bg-slate-200 hidden sm:block" />
          
          <div className="hidden sm:flex items-center gap-1">
            <button 
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-slate-100 text-primary" : "text-secondary/40"}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg ${viewMode === "list" ? "bg-slate-100 text-primary" : "text-secondary/40"}`}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Count & Results */}
      <div className="space-y-6">
        <p className="text-sm font-medium text-secondary/40">
          Showing {filteredProducts.length} results
        </p>

        {filteredProducts.length > 0 ? (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" 
            : "flex flex-col gap-6"
          }>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-secondary/20">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-bold text-secondary">No products found</h3>
            <p className="text-secondary/60">Try adjusting your search or filters to find what you're looking for.</p>
            <Button variant="outline" onClick={() => { setSearch(""); setCategory("All"); }}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      {/* Pagination Mockup */}
      <div className="flex justify-center pt-12">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="primary" size="sm">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">3</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  );
}
