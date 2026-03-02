'use client';

import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import blogData from "@/data/blog.json";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-bold text-secondary">Health & Recovery Blog</h1>
        <p className="text-lg text-secondary/60">
          Expert advice, patient stories, and tips for managing your recovery with the right orthopaedic support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {blogData.posts.map((post) => (
          <Card key={post.id} className="flex flex-col group h-full">
            <Link href={`/blog/${post.id}`} className="relative h-64 overflow-hidden">
              <Image 
                src={post.image} 
                alt={post.title} 
                fill 
                className="object-cover group-hover:scale-105 transition-premium"
              />
              <div className="absolute top-4 left-4">
                <Badge variant="primary">{post.category}</Badge>
              </div>
            </Link>
            
            <div className="p-8 flex flex-col flex-grow space-y-4">
              <div className="flex items-center gap-6 text-sm text-secondary/40 font-medium">
                <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
              </div>
              
              <Link href={`/blog/${post.id}`} className="block">
                <h2 className="text-2xl font-bold text-secondary group-hover:text-primary transition-premium leading-tight">
                  {post.title}
                </h2>
              </Link>
              
              <p className="text-secondary/60 leading-relaxed flex-grow">
                {post.excerpt}
              </p>
              
              <Link href={`/blog/${post.id}`} className="pt-4 flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all">
                Read Full Article <ArrowRight size={18} />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
