/* eslint-disable no-unused-vars */
// src/admin/PostsManager.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { 
  Plus, Search, Edit, Trash2, Eye, Filter, 
  Calendar, Clock, User, Tag, MoreVertical,
  CheckCircle, XCircle, Copy, Archive, Star,
  ChevronLeft, ChevronRight, Download, Upload,
  FileText, Image, Link2, Settings, Save
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { posts, getPostBySlug, getLatestPosts } from "../data/posts";
import { categories, categoryColors } from "../data/categories";
import { authors } from "../data/authors";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

// Post Table Row Component
function PostRow({ post, onEdit, onDelete, onPreview, index }) {
  const [showActions, setShowActions] = useState(false);

  return (
    <motion.tr
      variants={fadeInUp}
      className="border-b border-[#94A3B8]/10 hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 transition-colors group"
    >
      <td className="py-4 px-2">
        <div className="flex items-center gap-3">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div>
            <p className="font-medium text-[#0B1220] dark:text-[#F8FAFC] line-clamp-1">
              {post.title}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Badge 
                variant="outline" 
                size="sm"
                style={{ borderColor: categoryColors[post.category] || "#0E7490" }}
              >
                {post.category}
              </Badge>
              <span className="text-xs text-[#94A3B8]">ID: {post.slug}</span>
            </div>
          </div>
        </div>
      </td>
      
      <td className="py-4 px-2">
        <div className="flex items-center gap-2">
          <img 
            src={post.author.avatar} 
            alt={post.author.name}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-[#94A3B8]">{post.author.name}</span>
        </div>
      </td>
      
      <td className="py-4 px-2">
        <div className="text-sm text-[#94A3B8]">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {post.date}
          </div>
          <div className="flex items-center gap-1 mt-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </div>
        </div>
      </td>
      
      <td className="py-4 px-2">
        <div className="flex items-center gap-3">
          <Badge variant="success" size="sm" className="bg-green-500/10 text-green-500">
            Published
          </Badge>
        </div>
      </td>
      
      <td className="py-4 px-2">
        <div className="flex items-center gap-1">
          <span className="text-sm font-medium">{post.likes}</span>
          <span className="text-xs text-[#94A3B8] ml-1">likes</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-sm font-medium">{post.views}</span>
          <span className="text-xs text-[#94A3B8] ml-1">views</span>
        </div>
      </td>
      
      <td className="py-4 px-2 relative">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onPreview(post)}
            className="p-2 hover:text-[#0E7490] transition-colors"
            title="Preview"
          >
            <Eye className="h-4 w-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(post)}
            className="p-2 hover:text-blue-500 transition-colors"
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(post)}
            className="p-2 hover:text-red-500 transition-colors"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:text-[#94A3B8] transition-colors"
            title="More actions"
            onClick={() => setShowActions(!showActions)}
          >
            <MoreVertical className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {showActions && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#0B1220] rounded-lg shadow-xl border border-[#94A3B8]/20 z-50"
            >
              <div className="py-1">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                  <Copy className="h-4 w-4" /> Duplicate
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                  <Archive className="h-4 w-4" /> Archive
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                  <Star className="h-4 w-4" /> Feature
                </button>
                <hr className="border-[#94A3B8]/20 my-1" />
                <button className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-500/10 flex items-center gap-2">
                  <Trash2 className="h-4 w-4" /> Delete permanently
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </td>
    </motion.tr>
  );
}

// Stats Card Component
function StatCard({ title, value, icon: Icon, color }) {
  return (
    <Card className="p-4 hover:shadow-lg transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#94A3B8]">{title}</p>
          <p className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mt-1">{value}</p>
        </div>
        <div className={`p-3 bg-gradient-to-r ${color} rounded-xl`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </Card>
  );
}

// Filter Bar Component
function FilterBar({ filters, setFilters, categories }) {
  return (
    <Card className="p-4">
      <div className="flex flex-wrap gap-4 items-center justify-between">
        {/* Search */}
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search posts..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
          />
        </div>

        {/* Category Filter */}
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>

        {/* Sort By */}
        <select
          value={filters.sortBy}
          onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
          className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="popular">Most Popular</option>
          <option value="title">Title A-Z</option>
        </select>

        {/* Filter Toggle */}
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          More Filters
        </Button>
      </div>
    </Card>
  );
}

// Main Posts Manager Component
export default function PostsManager() {
  const navigate = useNavigate();
  const [allPosts, setAllPosts] = useState(posts);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    status: "all",
    sortBy: "newest"
  });
  
  const postsPerPage = 10;

  // Filter and sort posts
  const filteredPosts = allPosts
    .filter(post => {
      if (filters.search && !post.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !post.excerpt.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      if (filters.category !== "all" && post.category !== filters.category) return false;
      return true;
    })
    .sort((a, b) => {
      switch(filters.sortBy) {
        case "newest": return new Date(b.date) - new Date(a.date);
        case "oldest": return new Date(a.date) - new Date(b.date);
        case "popular": return b.likes - a.likes;
        case "title": return a.title.localeCompare(b.title);
        default: return 0;
      }
    });

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  // Stats
  const stats = {
    total: allPosts.length,
    published: allPosts.length,
    drafts: 0,
    featured: 2,
    totalViews: allPosts.reduce((sum, p) => sum + parseInt(p.views.replace('k', '')) * 1000, 0),
    totalLikes: allPosts.reduce((sum, p) => sum + p.likes, 0)
  };

  const handleEdit = (post) => {
    navigate(`/admin/posts/edit/${post.slug}`);
  };

  const handleDelete = (post) => {
    if (window.confirm(`Are you sure you want to delete "${post.title}"?`)) {
      setAllPosts(prev => prev.filter(p => p.slug !== post.slug));
    }
  };

  const handlePreview = (post) => {
    window.open(`/blog/${post.slug}`, '_blank');
  };

  const handleBulkDelete = () => {
    if (selectedPosts.length > 0 && window.confirm(`Delete ${selectedPosts.length} posts?`)) {
      setAllPosts(prev => prev.filter(p => !selectedPosts.includes(p.slug)));
      setSelectedPosts([]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedPosts.length === currentPosts.length) {
      setSelectedPosts([]);
    } else {
      setSelectedPosts(currentPosts.map(p => p.slug));
    }
  };

  const toggleSelectPost = (slug) => {
    if (selectedPosts.includes(slug)) {
      setSelectedPosts(prev => prev.filter(s => s !== slug));
    } else {
      setSelectedPosts(prev => [...prev, slug]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]"
    >
      {/* Header */}
      <header className="bg-white dark:bg-[#0B1220] border-b border-[#94A3B8]/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link to="/admin/dashboard">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">
                <span className="text-[#0E7490] dark:text-[#22C55E]">Posts</span> Manager
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              
              <Button variant="outline" size="sm" className="gap-2">
                <Upload className="h-4 w-4" />
                Import
              </Button>
              
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                New Post
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <StatCard title="Total Posts" value={stats.total} icon={FileText} color="from-[#0E7490] to-[#22C55E]" />
          <StatCard title="Published" value={stats.published} icon={CheckCircle} color="from-green-500 to-green-600" />
          <StatCard title="Drafts" value={stats.drafts} icon={Clock} color="from-orange-500 to-orange-600" />
          <StatCard title="Featured" value={stats.featured} icon={Star} color="from-yellow-500 to-yellow-600" />
          <StatCard title="Total Views" value={(stats.totalViews / 1000).toFixed(1) + 'K'} icon={Eye} color="from-purple-500 to-purple-600" />
        </motion.div>

        {/* Filter Bar */}
        <FilterBar 
          filters={filters} 
          setFilters={setFilters} 
          categories={categories.map(c => c.name)}
        />

        {/* Bulk Actions */}
        {selectedPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-[#0E7490]/10 rounded-lg flex items-center justify-between"
          >
            <span className="text-sm font-medium">
              {selectedPosts.length} posts selected
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Archive className="h-4 w-4" />
                Archive
              </Button>
              <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:text-red-600">
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelectedPosts([])}>
                Cancel
              </Button>
            </div>
          </motion.div>
        )}

        {/* Posts Table */}
        <Card className="mt-6 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-[#0B1220] border-b border-[#94A3B8]/20">
                  <th className="py-4 px-2 w-10">
                    <input
                      type="checkbox"
                      checked={selectedPosts.length === currentPosts.length && currentPosts.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-[#94A3B8]/30"
                    />
                  </th>
                  <th className="py-4 px-2 text-left text-sm font-medium text-[#94A3B8]">Title</th>
                  <th className="py-4 px-2 text-left text-sm font-medium text-[#94A3B8]">Author</th>
                  <th className="py-4 px-2 text-left text-sm font-medium text-[#94A3B8]">Date</th>
                  <th className="py-4 px-2 text-left text-sm font-medium text-[#94A3B8]">Status</th>
                  <th className="py-4 px-2 text-left text-sm font-medium text-[#94A3B8]">Engagement</th>
                  <th className="py-4 px-2 text-left text-sm font-medium text-[#94A3B8]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentPosts.map((post, index) => (
                  <PostRow
                    key={post.slug}
                    post={post}
                    index={index}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onPreview={handlePreview}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {currentPosts.length === 0 && (
            <div className="text-center py-16">
              <FileText className="h-12 w-12 text-[#94A3B8] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                No posts found
              </h3>
              <p className="text-[#94A3B8] mb-4">
                Try adjusting your filters or create a new post
              </p>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create New Post
              </Button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center p-4 border-t border-[#94A3B8]/20">
              <p className="text-sm text-[#94A3B8]">
                Showing {(currentPage - 1) * postsPerPage + 1} to {Math.min(currentPage * postsPerPage, filteredPosts.length)} of {filteredPosts.length} posts
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.max(1, p-1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 text-sm">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </main>
    </motion.div>
  );
}
