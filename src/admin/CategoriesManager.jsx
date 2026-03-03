/* eslint-disable no-unused-vars */
// src/admin/CategoriesManager.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Tag, Plus, Edit, Trash2, Save, X, ChevronLeft,
  Eye, EyeOff, Star, Copy, Check, AlertCircle,
  Palette, Hash, FileText, ArrowUp, ArrowDown
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { categories, categoryColors, categoryIcons } from "../data/categories";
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

// Color picker options
const colorOptions = [
  "#0E7490", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6",
  "#EC4899", "#06B6D4", "#84CC16", "#6366F1", "#14B8A6",
  "#F97316", "#6B7280"
];

// Icon options
const iconOptions = ["📁", "⚛️", "🤖", "⚙️", "🎨", "📱", "🚀", "🐍", "🎯", "🔌", "🔒", "☁️", "🗄️"];

// Category Card Component
function CategoryCard({ category, onEdit, onDelete, postCount }) {
  const [showActions, setShowActions] = useState(false);

  return (
    <motion.div variants={fadeInUp} className="relative group">
      <Card className="p-6 hover:shadow-xl transition-all">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Category Icon */}
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${category.color}20` }}
            >
              {category.icon}
            </div>
            
            {/* Category Info */}
            <div>
              <h3 className="text-lg font-bold text-[#0B1220] dark:text-[#F8FAFC]">
                {category.name}
              </h3>
              <p className="text-sm text-[#94A3B8]">ID: {category.id}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(category)}
              className="p-2 hover:text-blue-500 transition-colors"
              title="Edit"
            >
              <Edit className="h-4 w-4" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(category)}
              className="p-2 hover:text-red-500 transition-colors"
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* Category Details */}
        <div className="space-y-3">
          {/* Post Count */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#94A3B8] flex items-center gap-1">
              <FileText className="h-4 w-4" />
              Articles
            </span>
            <span className="font-medium text-[#0B1220] dark:text-[#F8FAFC]">
              {postCount}
            </span>
          </div>

          {/* Color Preview */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#94A3B8] flex items-center gap-1">
              <Palette className="h-4 w-4" />
              Color
            </span>
            <div className="flex items-center gap-2">
              <div 
                className="w-6 h-6 rounded-full border-2 border-white shadow"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-xs font-mono">{category.color}</span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="pt-3 border-t border-[#94A3B8]/20">
            <Badge variant="outline" size="sm" className="w-full justify-center">
              {postCount} {postCount === 1 ? 'post' : 'posts'}
            </Badge>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// Add/Edit Category Modal
function CategoryModal({ isOpen, onClose, onSave, editingCategory }) {
  const [formData, setFormData] = useState({
    id: editingCategory?.id || "",
    name: editingCategory?.name || "",
    color: editingCategory?.color || "#0E7490",
    icon: editingCategory?.icon || "📁",
    description: editingCategory?.description || "",
    visible: editingCategory?.visible !== false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: formData.id || formData.name.toLowerCase().replace(/\s+/g, '-')
    });
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-[#94A3B8]/20 rounded-lg">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Category Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., React, AI, Backend"
                required
                className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief description of this category"
                rows="3"
                className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
              />
            </div>

            {/* Color Picker */}
            <div>
              <label className="block text-sm font-medium mb-2">Category Color</label>
              <div className="grid grid-cols-6 gap-2">
                {colorOptions.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setFormData({ ...formData, color })}
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      formData.color === color ? 'border-[#0E7490] scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {formData.color === color && (
                      <Check className="h-5 w-5 text-white mx-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Icon Picker */}
            <div>
              <label className="block text-sm font-medium mb-2">Category Icon</label>
              <div className="grid grid-cols-6 gap-2">
                {iconOptions.map(icon => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setFormData({ ...formData, icon })}
                    className={`w-10 h-10 rounded-lg border-2 text-2xl flex items-center justify-center ${
                      formData.icon === icon ? 'border-[#0E7490] scale-110' : 'border-transparent'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Visibility Toggle */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.visible}
                onChange={(e) => setFormData({ ...formData, visible: e.target.checked })}
                className="rounded border-[#94A3B8]/30"
              />
              <label className="text-sm">Visible on frontend</label>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-[#94A3B8]/20">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" />
                {editingCategory ? 'Update Category' : 'Add Category'}
              </Button>
            </div>
          </form>
        </Card>
      </motion.div>
    </motion.div>
  );
}

// Main Categories Manager Component
export default function CategoriesManager() {
  const [categoryList, setCategoryList] = useState(categories);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");

  // Get post counts for each category
  const getPostCount = (categoryName) => {
    return posts.filter(post => post.category === categoryName).length;
  };

  // Filter categories
  const filteredCategories = categoryList
    .filter(cat => 
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.id.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch(sortBy) {
        case "name": return a.name.localeCompare(b.name);
        case "posts": return getPostCount(b.name) - getPostCount(a.name);
        case "id": return a.id.localeCompare(b.id);
        default: return 0;
      }
    });

  const handleAddCategory = () => {
    setEditingCategory(null);
    setShowModal(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setShowModal(true);
  };

  const handleSaveCategory = (newCategory) => {
    if (editingCategory) {
      // Update existing category
      setCategoryList(prev => 
        prev.map(c => c.id === editingCategory.id ? newCategory : c)
      );
    } else {
      // Add new category
      setCategoryList(prev => [...prev, newCategory]);
    }
    setShowModal(false);
  };

  const handleDeleteCategory = (category) => {
    const postCount = getPostCount(category.name);
    if (postCount > 0) {
      alert(`Cannot delete "${category.name}" because it has ${postCount} posts. Move posts to another category first.`);
      return;
    }
    
    if (window.confirm(`Are you sure you want to delete "${category.name}"?`)) {
      setCategoryList(prev => prev.filter(c => c.id !== category.id));
    }
  };

  const totalPosts = posts.length;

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
                <span className="text-[#0E7490] dark:text-[#22C55E]">Categories</span> Manager
              </h1>
            </div>
            
            <Button onClick={handleAddCategory} className="gap-2">
              <Plus className="h-4 w-4" />
              New Category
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
          <Card className="p-4">
            <p className="text-sm text-[#94A3B8]">Total Categories</p>
            <p className="text-2xl font-bold">{categoryList.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-[#94A3B8]">Total Posts</p>
            <p className="text-2xl font-bold">{totalPosts}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-[#94A3B8]">Avg Posts/Category</p>
            <p className="text-2xl font-bold">{(totalPosts / categoryList.length).toFixed(1)}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-[#94A3B8]">Most Used</p>
            <p className="text-2xl font-bold">
              {categoryList.sort((a,b) => getPostCount(b.name) - getPostCount(a.name))[0]?.name}
            </p>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <Card className="p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Search */}
            <div className="flex-1 min-w-[200px] relative">
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
              />
            </div>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
            >
              <option value="name">Sort by Name</option>
              <option value="posts">Sort by Posts</option>
              <option value="id">Sort by ID</option>
            </select>
          </div>
        </Card>

        {/* Categories Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {filteredCategories.map(category => (
            <CategoryCard
              key={category.id}
              category={category}
              postCount={getPostCount(category.name)}
              onEdit={handleEditCategory}
              onDelete={handleDeleteCategory}
            />
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <Card className="p-12 text-center">
            <Tag className="h-12 w-12 text-[#94A3B8] mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No categories found</h3>
            <p className="text-[#94A3B8] mb-4">Try adjusting your search</p>
            <Button onClick={handleAddCategory} className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Category
            </Button>
          </Card>
        )}
      </main>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <CategoryModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onSave={handleSaveCategory}
            editingCategory={editingCategory}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
