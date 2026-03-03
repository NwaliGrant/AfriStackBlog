/* eslint-disable no-unused-vars */
// src/pages/BlogListing.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Filter, X, Calendar, Clock, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

// Import data
import { posts } from "../data/posts";
import { categories } from "../data/categories";

// Import components
import PostCard from "../components/PostCard";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function BlogListing() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("latest"); // latest, popular
  const [visibleCount, setVisibleCount] = useState(6); // Show 6 posts initially
  const [expanded, setExpanded] = useState(false);

  // Filter and sort posts
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === "all" || 
      post.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort posts
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === "latest") {
      return new Date(b.date) - new Date(a.date);
    }
    // For popular, you could sort by views/likes
    return 0;
  });

  // Get featured post (first post)
  const featuredPost = posts[0];

  // Get visible posts based on expanded state
  const visiblePosts = expanded ? sortedPosts : sortedPosts.slice(0, visibleCount);

  // Toggle expand/collapse
  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]"
    >
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0E7490]/10 to-[#22C55E]/10 dark:from-[#0E7490]/20 dark:to-[#22C55E]/20 py-16">
        <div className="container mx-auto px-4">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-center text-[#0B1220] dark:text-[#F8FAFC] mb-4"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            Blog Posts
          </motion.h1>
          <motion.p 
            className="text-center text-[#94A3B8] max-w-2xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.1 }}
          >
            Explore our latest articles, tutorials, and insights from the African tech community.
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link to={`/blog/${featuredPost.slug}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all group">
                <div className="grid md:grid-cols-2 gap-6">
                  {featuredPost.image && (
                    <div className="h-64 md:h-full overflow-hidden">
                      <img 
                        src={featuredPost.image} 
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-8 flex flex-col justify-center">
                    <Badge variant="accent" className="mb-4 w-fit">
                      {featuredPost.category}
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#0B1220] dark:text-[#F8FAFC] group-hover:text-[#0E7490] dark:group-hover:text-[#22C55E] transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-[#94A3B8] mb-4 line-clamp-3">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#94A3B8] mb-6">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {featuredPost.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-[#0E7490] dark:text-[#22C55E] font-medium">
                      Read Article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        </section>
      )}

      {/* Search and Filter Bar */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-[#F8FAFC] dark:bg-[#0B1220] p-4 rounded-lg border border-[#94A3B8]/20">
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                <X className="h-4 w-4 text-[#94A3B8] hover:text-[#0E7490]" />
              </button>
            )}
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            <span className="text-sm text-[#94A3B8]">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490]"
            >
              <option value="latest">Latest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Filter className="h-4 w-4 text-[#94A3B8] mr-2" />
          <button
            onClick={() => {
              setSelectedCategory("all");
              setExpanded(false);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              selectedCategory === "all"
                ? "bg-[#0E7490] text-[#F8FAFC]"
                : "bg-[#F8FAFC] dark:bg-[#0B1220] text-[#94A3B8] border border-[#94A3B8]/30 hover:border-[#0E7490]"
            }`}
          >
            All Posts
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setExpanded(false);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap flex items-center gap-1 ${
                selectedCategory === cat.id
                  ? "bg-[#0E7490] text-[#F8FAFC]"
                  : "bg-[#F8FAFC] dark:bg-[#0B1220] text-[#94A3B8] border border-[#94A3B8]/30 hover:border-[#0E7490]"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
              <span className="text-xs ml-1 opacity-70">({cat.count})</span>
            </button>
          ))}
        </div>
      </section>

      {/* Posts Grid */}
      <section className="container mx-auto px-4 py-8 pb-20">
        {visiblePosts.length > 0 ? (
          <>
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {visiblePosts.map((post, index) => (
                <motion.div key={post.id} variants={fadeInUp}>
                  <PostCard post={post} />
                </motion.div>
              ))}
            </motion.div>

            {/* See More / See Less Button */}
            {sortedPosts.length > visibleCount && (
              <motion.div 
                className="flex justify-center mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  onClick={toggleExpand}
                  variant="outline"
                  size="lg"
                  className="gap-2 px-8"
                >
                  {expanded ? (
                    <>
                      See Less <ChevronUp className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      See More Articles <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </motion.div>
            )}

            {/* Results counter */}
            <div className="text-center mt-6 text-sm text-[#94A3B8]">
              Showing {visiblePosts.length} of {sortedPosts.length} articles
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <Card className="p-12 max-w-md mx-auto">
              <p className="text-[#94A3B8] text-lg mb-4">No posts found matching your criteria.</p>
              <Button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                  setExpanded(false);
                }}
              >
                Clear Filters
              </Button>
            </Card>
          </div>
        )}
      </section>
    </motion.div>
  );
}
