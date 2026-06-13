"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Calendar, Clock, ArrowLeft, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { blogPosts } from "@/data/blogs";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

type BlogCategory = "All" | "Legal" | "Investment" | "Technology";

export default function BlogListingPage() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="relative min-h-screen bg-navy-950 pt-28 pb-20 text-white font-sans overflow-hidden">
      {/* Background glow animations */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-navy-800/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb & Back */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/50 hover:text-gold-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gold-400 font-medium">Blog</span>
          </div>
        </div>

        {/* Page Heading */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
            Naina Publications
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3 leading-tight">
            Corporate Insights & <br className="hidden sm:inline" />
            <span className="text-gradient">Infrastructure Advisories</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-white/60 mt-4 leading-relaxed">
            Read professional construction logs, real estate market guides, legal updates, and project blueprints curated directly by our engineering and legal counsel.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center border-b border-white/5 pb-8 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {(["All", "Legal", "Investment", "Technology"] as BlogCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-gold-400 text-navy-950 shadow-gold"
                    : "text-white/60 hover:text-white hover:bg-white/5 border border-white/10"
                }`}
              >
                {cat === "All" ? "All Posts" : cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search articles, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-900/40 backdrop-blur border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-gold-400/50"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
          </div>
        </div>

        {/* Listing Grid */}
        <AnimatePresence mode="wait">
          {filteredPosts.length > 0 ? (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post) => (
                <motion.article
                  layout
                  key={post.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full flex flex-col group"
                >
                  <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                    <GlassCard
                      variant="navy"
                      hoverEffect={true}
                      className="flex flex-col h-full border border-white/5 bg-navy-900/30 backdrop-blur-md rounded-[24px] overflow-hidden"
                    >
                      {/* Image Header */}
                      <div className="relative h-48 w-full bg-navy-950 overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                          style={{ backgroundImage: `url(${post.featuredImage})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-400 text-navy-950 text-[10px] font-bold uppercase tracking-wider">
                          {post.category}
                        </span>
                      </div>

                      {/* Content Card Body */}
                      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                        <div className="flex flex-col gap-3">
                          {/* Date and Read Time */}
                          <div className="flex items-center gap-4 text-[10px] text-white/40 font-mono">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(post.date).toLocaleDateString("en-IN", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {post.readTime}
                            </span>
                          </div>

                          <h3 className="font-display text-lg font-bold text-white transition-colors duration-300 group-hover:text-gold-400 leading-snug">
                            {post.title}
                          </h3>

                          <p className="font-sans text-xs text-white/50 leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>

                        {/* Author metadata */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-4">
                          <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-full bg-navy-950 border border-gold-400/20 text-gold-400 flex items-center justify-center font-display text-xs font-bold">
                              {getInitials(post.author.name)}
                            </div>
                            <div className="leading-none">
                              <p className="text-[11px] font-bold text-white">{post.author.name}</p>
                              <p className="text-[9px] text-white/40 mt-0.5">{post.author.role}</p>
                            </div>
                          </div>
                          <span className="text-gold-400 flex items-center gap-0.5 text-xs font-bold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform duration-300">
                            Read
                            <ChevronRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <p className="font-sans text-white/40 text-sm">No publications found matching your parameters.</p>
              <Button
                variant="outline"
                className="mt-4 uppercase tracking-wide text-xs px-6"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Parameters
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
