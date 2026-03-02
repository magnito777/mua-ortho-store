'use client';

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react";
import blogData from "@/data/blog.json";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function BlogPostPage() {
  const { id } = useParams();
  const post = blogData.posts.find(p => p.id === id);

  if (!post) return <div className="p-20 text-center text-2xl font-bold">Post not found</div>;

  return (
    <article className="container mx-auto px-4 py-12 space-y-12 max-w-4xl">
      <Link href="/blog" className="inline-flex items-center gap-2 text-secondary/40 hover:text-primary transition-premium font-medium">
        <ArrowLeft size={18} /> Back to Blog
      </Link>

      <div className="space-y-6">
        <Badge variant="primary">{post.category}</Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-secondary leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center justify-between border-y border-medical-border py-4">
          <div className="flex items-center gap-6 text-sm text-secondary/60">
            <span className="flex items-center gap-2 font-medium"><Calendar size={18} /> {post.date}</span>
            <span className="flex items-center gap-2 font-medium text-secondary"><User size={18} /> {post.author}</span>
          </div>
          <button className="p-2 rounded-full hover:bg-slate-100 text-secondary/60 transition-premium">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="relative h-[400px] md:h-[500px] w-full rounded-[2rem] overflow-hidden border border-medical-border">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          className="object-cover"
        />
      </div>

      <div className="prose prose-lg max-w-none text-secondary/80 leading-relaxed font-medium">
        <p className="text-xl text-secondary font-bold mb-8">{post.excerpt}</p>
        <div className="space-y-6">
          <p>{post.content}</p>
          <p>Additional therapeutic advice continues here... Orthopaedic support is critical for long-term health. Choosing the right equipment ensures that your recovery is not only faster but more sustainable.</p>
          <h2 className="text-2xl font-bold text-secondary pt-4">Sustainable Recovery</h2>
          <p>Recovery is often a journey rather than a destination. At MUA Orthopaedic, we believe in providing the tools that empower you to take charge of your healing journey. Our products are selected for their durability, ergonomic design, and clinical effectiveness.</p>
        </div>
      </div>

      <div className="bg-slate-50 p-10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8 border border-medical-border mt-20">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-secondary">Need Professional Guidance?</h3>
          <p className="text-secondary/60">Our experts can help you select the right support for your condition.</p>
        </div>
        <Link href="/contact">
          <Button size="lg">Contact a Specialist</Button>
        </Link>
      </div>
    </article>
  );
}
