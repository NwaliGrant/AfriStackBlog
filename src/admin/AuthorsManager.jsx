/* eslint-disable no-unused-vars */
// src/admin/AuthorsManager.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Users, Plus, Edit, Trash2, Save, X, ChevronLeft,
  Mail, Github, Twitter, Linkedin, Globe, Award,
  FileText, Star, Heart, Calendar, Check, AlertCircle,
  Search, Filter, MoreVertical, Eye, EyeOff
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { authors, getAuthorStats, formatFollowers } from "../data/authors";
import { posts } from "../data/posts";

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

// Author Card Component
function AuthorCard({ author, onEdit, onDelete, onToggleFeatured, postCount }) {
  const [showActions, setShowActions] = useState(false);

  return (
    <motion.div variants={fadeInUp} className="relative group">
      <Card className="p-6 hover:shadow-xl transition-all">
        {/* Featured Badge */}
        {author.featured && (
          <div className="absolute top-4 right-4">
            <Badge variant="accent" size="sm" className="gap-1">
              <Star className="h-3 w-3" />
              Featured
            </Badge>
          </div>
        )}

        <div className="text-center mb-4">
          {/* Avatar */}
          <div className="relative inline-block">
            <img 
              src={author.avatar} 
              alt={author.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-[#0E7490]/20 group-hover:border-[#0E7490] transition-all"
            />
            {author.featured && (
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#22C55E] rounded-full flex items-center justify-center">
                <Award className="h-4 w-4 text-white" />
              </div>
            )}
          </div>

          {/* Author Info */}
          <h3 className="text-xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
            {author.name}
          </h3>
          <p className="text-[#0E7490] dark:text-[#22C55E] text-sm mb-2">
            {author.role}
          </p>
          <p className="text-xs text-[#94A3B8] mb-3">
            {author.credentials}
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-4 text-sm mb-4">
            <div className="text-center">
              <p className="font-bold text-[#0B1220] dark:text-[#F8FAFC]">{author.articles}</p>
              <p className="text-xs text-[#94A3B8]">Articles</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-[#0B1220] dark:text-[#F8FAFC]">{author.followers}</p>
              <p className="text-xs text-[#94A3B8]">Followers</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-[#0B1220] dark:text-[#F8FAFC]">{postCount}</p>
              <p className="text-xs text-[#94A3B8]">Posts</p>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-[#94A3B8] line-clamp-2 mb-4">
            {author.bio}
          </p>

          {/* Expertise Tags */}
          <div className="flex flex-wrap gap-1 justify-center mb-4">
            {author.expertise?.slice(0, 3).map(exp => (
              <Badge key={exp} variant="outline" size="sm">
                {exp}
              </Badge>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-2 mb-4">
            {author.social?.twitter && (
              <a href={author.social.twitter} target="_blank" rel="noopener noreferrer" 
                 className="p-2 bg-[#1DA1F2]/10 text-[#1DA1F2] rounded-lg hover:bg-[#1DA1F2] hover:text-white transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            )}
            {author.social?.linkedin && (
              <a href={author.social.linkedin} target="_blank" rel="noopener noreferrer"
                 className="p-2 bg-[#0A66C2]/10 text-[#0A66C2] rounded-lg hover:bg-[#0A66C2] hover:text-white transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            {author.social?.github && (
              <a href={author.social.github} target="_blank" rel="noopener noreferrer"
                 className="p-2 bg-[#333]/10 text-[#333] dark:text-[#F8FAFC] rounded-lg hover:bg-[#333] hover:text-white transition-colors">
                <Github className="h-4 w-4" />
              </a>
            )}
            {author.social?.website && (
              <a href={author.social.website} target="_blank" rel="noopener noreferrer"
                 className="p-2 bg-[#0E7490]/10 text-[#0E7490] rounded-lg hover:bg-[#0E7490] hover:text-white transition-colors">
                <Globe className="h-4 w-4" />
              </a>
            )}
          </div>

          {/* Location & Joined */}
          <div className="text-xs text-[#94A3B8] space-y-1">
            <p>📍 {author.location}</p>
            <p>📅 Joined {author.joined}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-2 pt-4 border-t border-[#94A3B8]/20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleFeatured(author)}
            className={`p-2 rounded-lg transition-colors ${
              author.featured 
                ? 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20' 
                : 'bg-[#94A3B8]/10 text-[#94A3B8] hover:bg-[#94A3B8]/20'
            }`}
            title={author.featured ? 'Remove from featured' : 'Add to featured'}
          >
            <Star className="h-4 w-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(author)}
            className="p-2 bg-blue-500/10 text-blue-500 rounded-lg hover:bg-blue-500/20 transition-colors"
            title="Edit"
          >
            <Edit className="h-4 w-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(author)}
            className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors"
            title="Delete"
          >
            <Trash2 className="h-4 w-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowActions(!showActions)}
            className="p-2 bg-[#94A3B8]/10 text-[#94A3B8] rounded-lg hover:bg-[#94A3B8]/20 transition-colors"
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
              className="absolute right-4 mt-2 w-48 bg-white dark:bg-[#0B1220] rounded-lg shadow-xl border border-[#94A3B8]/20 z-50"
            >
              <div className="py-1">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                  <Mail className="h-4 w-4" /> Send email
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                  <FileText className="h-4 w-4" /> View posts
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                  <EyeOff className="h-4 w-4" /> Hide profile
                </button>
                <hr className="border-[#94A3B8]/20 my-1" />
                <button className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-500/10 flex items-center gap-2">
                  <Trash2 className="h-4 w-4" /> Delete permanently
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

// Add/Edit Author Modal
function AuthorModal({ isOpen, onClose, onSave, editingAuthor }) {
  const [formData, setFormData] = useState({
    id: editingAuthor?.id || "",
    name: editingAuthor?.name || "",
    email: editingAuthor?.email || "",
    role: editingAuthor?.role || "",
    credentials: editingAuthor?.credentials || "",
    bio: editingAuthor?.bio || "",
    location: editingAuthor?.location || "",
    avatar: editingAuthor?.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    expertise: editingAuthor?.expertise?.join(", ") || "",
    articles: editingAuthor?.articles || 0,
    followers: editingAuthor?.followers || "0",
    featured: editingAuthor?.featured || false,
    joined: editingAuthor?.joined || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    social: {
      twitter: editingAuthor?.social?.twitter || "",
      linkedin: editingAuthor?.social?.linkedin || "",
      github: editingAuthor?.social?.github || "",
      website: editingAuthor?.social?.website || ""
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: formData.id || formData.name.toLowerCase().replace(/\s+/g, '-'),
      expertise: formData.expertise.split(',').map(e => e.trim()).filter(e => e),
      social: formData.social
    });
  };

  const handleSocialChange = (platform, value) => {
    setFormData({
      ...formData,
      social: { ...formData.social, [platform]: value }
    });
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-3xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {editingAuthor ? 'Edit Author' : 'Add New Author'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-[#94A3B8]/20 rounded-lg">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Role</label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="e.g., Senior Technical Writer"
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Credentials</label>
                  <input
                    type="text"
                    value={formData.credentials}
                    onChange={(e) => setFormData({ ...formData, credentials: e.target.value })}
                    placeholder="e.g., PhD Computer Science"
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., Lagos, Nigeria"
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Avatar URL</label>
                  <input
                    type="url"
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Expertise (comma separated)</label>
                  <input
                    type="text"
                    value={formData.expertise}
                    onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                    placeholder="React, Node.js, Python"
                    className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Articles</label>
                    <input
                      type="number"
                      value={formData.articles}
                      onChange={(e) => setFormData({ ...formData, articles: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Followers</label>
                    <input
                      type="text"
                      value={formData.followers}
                      onChange={(e) => setFormData({ ...formData, followers: e.target.value })}
                      placeholder="12.5k"
                      className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded border-[#94A3B8]/30"
                  />
                  <label className="text-sm">Featured Author</label>
                </div>
              </div>
            </div>

            {/* Bio - Full Width */}
            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows="3"
                className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
              />
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Twitter URL</label>
                <input
                  type="url"
                  value={formData.social.twitter}
                  onChange={(e) => handleSocialChange('twitter', e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">LinkedIn URL</label>
                <input
                  type="url"
                  value={formData.social.linkedin}
                  onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">GitHub URL</label>
                <input
                  type="url"
                  value={formData.social.github}
                  onChange={(e) => handleSocialChange('github', e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Website URL</label>
                <input
                  type="url"
                  value={formData.social.website}
                  onChange={(e) => handleSocialChange('website', e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-[#94A3B8]/20">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" />
                {editingAuthor ? 'Update Author' : 'Add Author'}
              </Button>
            </div>
          </form>
        </Card>
      </motion.div>
    </motion.div>
  );
}

// Stats Card Component
function StatCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <Card className="p-4 hover:shadow-lg transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#94A3B8]">{title}</p>
          <p className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mt-1">{value}</p>
          {subtitle && <p className="text-xs text-[#94A3B8] mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 bg-gradient-to-r ${color} rounded-xl`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </Card>
  );
}

// Main Authors Manager Component
export default function AuthorsManager() {
  const [authorList, setAuthorList] = useState(authors);
  const [showModal, setShowModal] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFeatured, setFilterFeatured] = useState("all");

  // Get post counts for each author
  const getPostCount = (authorName) => {
    return posts.filter(post => post.author.name === authorName).length;
  };

  // Get author stats
  const stats = getAuthorStats();

  // Filter authors
  const filteredAuthors = authorList
    .filter(author => {
      if (searchQuery && !author.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !author.role.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (filterFeatured === "featured" && !author.featured) return false;
      if (filterFeatured === "not-featured" && author.featured) return false;
      return true;
    })
    .sort((a, b) => b.articles - a.articles);

  const handleAddAuthor = () => {
    setEditingAuthor(null);
    setShowModal(true);
  };

  const handleEditAuthor = (author) => {
    setEditingAuthor(author);
    setShowModal(true);
  };

  const handleSaveAuthor = (newAuthor) => {
    if (editingAuthor) {
      // Update existing author
      setAuthorList(prev => 
        prev.map(a => a.id === editingAuthor.id ? newAuthor : a)
      );
    } else {
      // Add new author
      setAuthorList(prev => [...prev, newAuthor]);
    }
    setShowModal(false);
  };

  const handleDeleteAuthor = (author) => {
    const postCount = getPostCount(author.name);
    if (postCount > 0) {
      alert(`Cannot delete "${author.name}" because they have ${postCount} posts. Reassign posts first.`);
      return;
    }
    
    if (window.confirm(`Are you sure you want to delete "${author.name}"?`)) {
      setAuthorList(prev => prev.filter(a => a.id !== author.id));
    }
  };

  const handleToggleFeatured = (author) => {
    setAuthorList(prev => 
      prev.map(a => a.id === author.id ? { ...a, featured: !a.featured } : a)
    );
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
                <span className="text-[#0E7490] dark:text-[#22C55E]">Authors</span> Manager
              </h1>
            </div>
            
            <Button onClick={handleAddAuthor} className="gap-2">
              <Plus className="h-4 w-4" />
              New Author
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <StatCard 
            title="Total Authors" 
            value={stats.totalAuthors} 
            icon={Users} 
            color="from-[#0E7490] to-[#22C55E]"
          />
          <StatCard 
            title="Featured Authors" 
            value={stats.featuredAuthors} 
            icon={Star} 
            color="from-yellow-500 to-yellow-600"
            subtitle={`${((stats.featuredAuthors / stats.totalAuthors) * 100).toFixed(0)}% of total`}
          />
          <StatCard 
            title="Total Articles" 
            value={stats.totalArticles} 
            icon={FileText} 
            color="from-blue-500 to-blue-600"
          />
          <StatCard 
            title="Avg Articles/Author" 
            value={(stats.totalArticles / stats.totalAuthors).toFixed(1)} 
            icon={Award} 
            color="from-purple-500 to-purple-600"
          />
        </motion.div>

        {/* Search and Filters */}
        <Card className="p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Search */}
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
              />
            </div>

            {/* Featured Filter */}
            <select
              value={filterFeatured}
              onChange={(e) => setFilterFeatured(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
            >
              <option value="all">All Authors</option>
              <option value="featured">Featured Only</option>
              <option value="not-featured">Not Featured</option>
            </select>
          </div>
        </Card>

        {/* Authors Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {filteredAuthors.map(author => (
            <AuthorCard
              key={author.id}
              author={author}
              postCount={getPostCount(author.name)}
              onEdit={handleEditAuthor}
              onDelete={handleDeleteAuthor}
              onToggleFeatured={handleToggleFeatured}
            />
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredAuthors.length === 0 && (
          <Card className="p-12 text-center">
            <Users className="h-12 w-12 text-[#94A3B8] mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No authors found</h3>
            <p className="text-[#94A3B8] mb-4">Try adjusting your search or add a new author</p>
            <Button onClick={handleAddAuthor} className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Author
            </Button>
          </Card>
        )}
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <AuthorModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onSave={handleSaveAuthor}
            editingAuthor={editingAuthor}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
