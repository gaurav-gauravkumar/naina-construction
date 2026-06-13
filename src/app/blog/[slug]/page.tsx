import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, ChevronRight, Bookmark } from "lucide-react";
import { blogPosts } from "@/data/blogs";
import { GlassCard } from "@/components/ui/GlassCard";
import SidebarForm from "@/components/layout/SidebarForm";
import JsonLd from "@/components/seo/JsonLd";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes at compile time for maximum speed
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Dynamic SEO metadata generation
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return {
      title: "Article Not Found | Naina Infra",
    };
  }

  return {
    title: `${post.title} | Naina Infra`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      images: [
        {
          url: post.featuredImage,
          alt: post.title,
        },
      ],
      url: `https://nainainfra.com/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage],
    },
    alternates: {
      canonical: `https://nainainfra.com/blog/${post.slug}`,
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center text-white">
        <h1 className="font-display text-2xl font-bold">Article Not Found</h1>
        <Link href="/blog" className="mt-4 text-gold-400 hover:underline">
          Back to Publications
        </Link>
      </div>
    );
  }

  // Get related reads
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="relative min-h-screen bg-navy-950 pt-28 pb-20 text-white font-sans overflow-hidden">
      {/* Inject SEO JSON-LD schema for Blog Posting */}
      <JsonLd
        type="blog"
        blogData={{
          title: post.title,
          description: post.excerpt,
          url: `https://nainainfra.com/blog/${post.slug}`,
          datePublished: post.date,
          authorName: post.author.name,
          imageUrl: `https://nainainfra.com${post.featuredImage}`,
        }}
      />

      {/* Glow overlays */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-gold-500/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-navy-800/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <Link
            href="/blog"
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/50 hover:text-gold-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Publications
          </Link>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gold-400 font-medium truncate max-w-[200px]">{post.title}</span>
          </div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Article Reader Body (lg:col-span-8) */}
          <article className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Header section */}
            <header className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/20 text-gold-400 text-[10px] font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  Published Article
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                {post.title}
              </h1>

              {/* Author & Stats bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6 mt-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 flex items-center justify-center font-display text-sm font-bold shadow-md">
                    {getInitials(post.author.name)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white leading-none mb-1">{post.author.name}</p>
                    <p className="text-[10px] text-white/40">{post.author.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-white/40 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-gold-400" />
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-gold-400" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            <div className="relative w-full aspect-video rounded-[24px] overflow-hidden border border-white/10 shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${post.featuredImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
            </div>

            {/* Render Body Content Blocks */}
            <section className="flex flex-col gap-6 font-sans text-sm sm:text-base text-white/80 leading-relaxed mt-4">
              {post.blocks.map((block, idx) => {
                switch (block.type) {
                  case "heading":
                    return (
                      <h2 key={idx} className="font-display text-xl sm:text-2xl font-bold text-white mt-4">
                        {block.content}
                      </h2>
                    );
                  case "subheading":
                    return (
                      <h3 key={idx} className="font-display text-lg font-bold text-gold-400 mt-2">
                        {block.content}
                      </h3>
                    );
                  case "paragraph":
                    return (
                      <p key={idx} className="text-white/70">
                        {block.content}
                      </p>
                    );
                  case "quote":
                    return (
                      <blockquote key={idx} className="relative border-l-2 border-gold-400 bg-gold-400/5 px-6 py-4 rounded-r-xl italic text-white/90 my-2">
                        {block.content}
                      </blockquote>
                    );
                  case "list":
                    return (
                      <ul key={idx} className="list-disc pl-6 space-y-2 text-white/70">
                        {Array.isArray(block.content) &&
                          block.content.map((item, subIdx) => (
                            <li key={subIdx} className="pl-1">
                              {item}
                            </li>
                          ))}
                      </ul>
                    );
                  default:
                    return null;
                }
              })}
            </section>
          </article>

          {/* Right: Sidebar CTAs & Related Articles (lg:col-span-4) */}
          <aside className="lg:col-span-4 flex flex-col gap-8 w-full">
            
            {/* Quick Contact Form */}
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="p-6 border border-gold-400/10 bg-navy-900/40 backdrop-blur-md rounded-[24px]"
            >
              <h4 className="font-display text-base font-bold text-white mb-2 flex items-center gap-2">
                <Bookmark className="h-4.5 w-4.5 text-gold-400" />
                Quick Advisory Inquiry
              </h4>
              <p className="font-sans text-[11px] text-white/50 leading-relaxed mb-4">
                Have questions about RERA registries or investment corridors in Patna? Submit a request to connect.
              </p>

              {/* Simplified Sidebar Form */}
              <SidebarForm />
            </GlassCard>

            {/* Related Reads */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                Related Advisories
              </h4>
              <div className="flex flex-col gap-4">
                {relatedPosts.map((related) => (
                  <Link key={related.slug} href={`/blog/${related.slug}`}>
                    <GlassCard
                      variant="plain"
                      className="p-4 border border-white/5 hover:border-gold-400/20 bg-navy-900/30 backdrop-blur-sm rounded-[16px] group transition-all duration-300"
                    >
                      <span className="text-[9px] font-bold text-gold-400 uppercase tracking-wider">
                        {related.category}
                      </span>
                      <h5 className="font-display text-xs sm:text-sm font-bold text-white group-hover:text-gold-400 transition-colors mt-1 leading-snug line-clamp-2">
                        {related.title}
                      </h5>
                      <div className="flex items-center gap-3 text-[10px] text-white/40 font-mono mt-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(related.date).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            </div>

          </aside>

        </div>

      </div>
    </div>
  );
}
