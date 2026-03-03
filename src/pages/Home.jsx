/* eslint-disable no-unused-vars */
// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, Sparkles, Star } from "lucide-react";

// Import data
import { posts } from "../data/posts";
import { categories } from "../data/categories";
import { authors } from "../data/authors";

// Import components
import Button from "../components/ui/Button";
import PostCard from "../components/PostCard";
import VideoSection from "../components/VideoSection";
import AdBanner from "../components/AdBanner";
import NewsletterSignup from "../components/NewsletterSignup";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  // Get all posts
  const allPosts = posts;
  
  // Get first 4 posts for featured/articles section
  const featuredArticles = allPosts.slice(0, 4);
  
  // Get active categories (with posts)
  const activeCategories = categories.filter(cat => cat.count > 0).slice(0, 8);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]"
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0E7490]/10 to-[#22C55E]/10 dark:from-[#0E7490]/20 dark:to-[#22C55E]/20">
        <motion.div 
          className="absolute inset-0 opacity-30"
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 1, 0]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <div className="absolute top-20 left-10 w-64 h-64 bg-[#0E7490]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#22C55E]/10 rounded-full blur-3xl" />
        </motion.div>

        <div className="container relative px-4 py-24 md:py-36 mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0E7490]/30 bg-[#0E7490]/10 px-4 py-1.5 text-sm font-medium text-[#0E7490] dark:text-[#22C55E]">
                <Sparkles className="h-4 w-4" />
                For African Developers
              </span>
            </motion.div>

            <motion.h1 
              className="text-4xl md:text-7xl font-bold mb-6"
              variants={fadeInUp}
            >
              <span className="text-[#0B1220] dark:text-[#F8FAFC]">Code. Build. </span>
              <motion.span 
                className="inline-block bg-gradient-to-r from-[#0E7490] to-[#22C55E] bg-clip-text text-transparent"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Innovate.
              </motion.span>
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-[#94A3B8] mb-8 leading-relaxed"
              variants={fadeInUp}
            >
              AfriStack is your go-to tech blog covering AI, web development, 
              and emerging technologies — built by and for African developers.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <Link to="/blog">
                <Button size="lg" className="gap-2 group">
                  Read the Blog 
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Button>
              </Link>
              
              <a href="#newsletter">
                <Button variant="outline" size="lg">
                  Subscribe
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trending Topics */}
      <section className="container mx-auto px-4 py-16">
        <motion.div 
          className="flex items-center gap-2 mb-8"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <TrendingUp className="h-5 w-5 text-[#0E7490] dark:text-[#22C55E]" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">
            Trending Topics
          </h2>
        </motion.div>

        <motion.div 
          className="flex flex-wrap gap-3"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {activeCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              variants={fadeInUp}
              whileHover={{ scale: 1.1 }}
            >
              <Link
                to={`/blog?category=${cat.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] px-5 py-2.5 text-sm font-medium text-[#94A3B8] hover:border-[#0E7490] hover:text-[#0E7490] dark:hover:border-[#22C55E] dark:hover:text-[#22C55E] transition-all group"
              >
                <span className="text-lg">{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="text-xs bg-[#0E7490]/10 dark:bg-[#22C55E]/10 px-2 py-0.5 rounded-full text-[#0E7490] dark:text-[#22C55E]">
                  {cat.count}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Articles - NOW UNDER TRENDING TOPICS */}
      <section className="container mx-auto px-4 pb-16">
        <motion.div 
          className="flex items-center gap-2 mb-8"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Star className="h-5 w-5 text-[#0E7490] dark:text-[#22C55E]" fill="currentColor" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">
            Featured Articles
          </h2>
        </motion.div>

        <motion.div 
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {featuredArticles.map((post) => (
            <motion.div key={post.id} variants={fadeInUp}>
              <PostCard post={post} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link to="/blog">
            <Button variant="outline" className="gap-2">
              View All Articles <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Video Section */}
      <VideoSection />

      {/* Ad Banner */}
      <motion.section 
        className="container mx-auto px-4 pb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <AdBanner />
      </motion.section>

      {/* Latest Posts */}
      <section className="container mx-auto px-4 pb-16">
        <motion.div 
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">
            Latest Posts
          </h2>
          <motion.div whileHover={{ x: 5 }}>
            <Link to="/blog">
              <Button variant="ghost" className="gap-1 text-[#0E7490] dark:text-[#22C55E]">
                View all <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {featuredArticles.map((post) => (
            <motion.div key={post.id} variants={fadeInUp}>
              <PostCard post={post} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Newsletter */}
      <motion.section 
        id="newsletter" 
        className="container mx-auto px-4 pb-20"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <NewsletterSignup />
      </motion.section>
    </motion.div>
  );
}
