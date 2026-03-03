/* eslint-disable no-unused-vars */
// src/admin/NewPost.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { 
  ChevronLeft, Save, Image, Tag, User, Calendar,
  Eye, Globe, Lock, Clock, AlertCircle, CheckCircle,
  Bold, Italic, Underline, List, Link as LinkIcon,
  Code, AlignLeft, AlignCenter, AlignRight,
  Upload, X, Plus, Trash2, EyeOff
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { categories } from "../data/categories";
import { authors } from "../data/authors";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

// Toolbar Button Component
function ToolbarButton({ icon: Icon, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`p-2 rounded hover:bg-[#94A3B8]/20 transition-colors ${
        active ? 'text-[#0E7490] bg-[#0E7490]/10' : 'text-[#94A3B8]'
      }`}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

// Image Upload Component
function ImageUpload({ onImageUpload }) {
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        onImageUpload(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="border-2 border-dashed border-[#94A3B8]/30 rounded-lg p-6 text-center">
      {preview ? (
        <div className="relative">
          <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded" />
          <button
            onClick={() => setPreview(null)}
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <>
          <Upload className="h-8 w-8 text-[#94A3B8] mx-auto mb-2" />
          <p className="text-sm text-[#94A3B8] mb-2">
            Drag and drop an image, or click to browse
          </p>
          <p className="text-xs text-[#94A3B8] mb-4">
            Recommended size: 1200x630px (PNG, JPG, GIF)
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="image-upload"
          />
          <label htmlFor="image-upload">
            <Button variant="outline" size="sm" as="span">
              Choose Image
            </Button>
          </label>
        </>
      )}
    </div>
  );
}

// Tag Input Component
function TagInput({ tags, onAddTag, onRemoveTag }) {
  const [input, setInput] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      e.preventDefault();
      onAddTag(input.trim());
      setInput("");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map(tag => (
          <Badge key={tag} variant="primary" size="sm" className="gap-1">
            {tag}
            <button onClick={() => onRemoveTag(tag)} className="ml-1 hover:text-white">
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a tag and press Enter"
        className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
      />
    </div>
  );
}

// Main NewPost Component
export default function NewPost() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    author: "",
    tags: [],
    image: "",
    status: "draft",
    featured: false,
    allowComments: true,
    publishedAt: new Date().toISOString().split('T')[0]
  });

  const handleSave = () => {
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1500);
  };

  const handlePublish = () => {
    setFormData({ ...formData, status: "published" });
    handleSave();
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: title.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-')
    });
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
              <Link to="/admin/posts">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">
                <span className="text-[#0E7490] dark:text-[#22C55E]">Create New</span> Post
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant={formData.status === "published" ? "success" : "outline"} size="sm">
                {formData.status === "published" ? "Published" : "Draft"}
              </Badge>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPreview(!preview)}
                className="gap-2"
              >
                {preview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {preview ? "Edit" : "Preview"}
              </Button>
              
              {saved && (
                <div className="flex items-center gap-2 text-green-500 bg-green-500/10 px-3 py-1 rounded-full">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Saved!</span>
                </div>
              )}
              
              <Button variant="outline" size="sm" onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save Draft'}
              </Button>
              
              <Button size="sm" className="gap-2" onClick={handlePublish} disabled={saving}>
                {saving ? (
                  <>
                    <Clock className="h-4 w-4 animate-spin" />
                    Publishing...
                  </>
                ) : (
                  <>
                    <Globe className="h-4 w-4" />
                    Publish
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {preview ? (
          /* Preview Mode */
          <Card className="p-8">
            <h1 className="text-3xl font-bold mb-4">{formData.title || "Untitled Post"}</h1>
            <div className="flex items-center gap-4 text-sm text-[#94A3B8] mb-6">
              <span>By {formData.author || "Unknown Author"}</span>
              <span>•</span>
              <span>{formData.publishedAt}</span>
              {formData.category && (
                <>
                  <span>•</span>
                  <Badge variant="outline" size="sm">{formData.category}</Badge>
                </>
              )}
            </div>
            {formData.image && (
              <img src={formData.image} alt={formData.title} className="w-full h-64 object-cover rounded-lg mb-6" />
            )}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {formData.content || "No content yet..."}
            </div>
          </Card>
        ) : (
          /* Edit Mode */
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <Card className="p-6">
                <input
                  type="text"
                  value={formData.title}
                  onChange={handleTitleChange}
                  placeholder="Post Title"
                  className="w-full text-3xl font-bold bg-transparent border-none focus:outline-none placeholder:text-[#94A3B8]/50"
                />
                <div className="flex items-center gap-2 text-sm text-[#94A3B8] mt-2">
                  <Globe className="h-4 w-4" />
                  <span>Permalink: /blog/{formData.slug || 'untitled'}</span>
                </div>
              </Card>

              {/* Content Editor */}
              <Card className="p-6">
                {/* Toolbar */}
                <div className="flex flex-wrap gap-1 pb-4 mb-4 border-b border-[#94A3B8]/20">
                  <ToolbarButton icon={Bold} />
                  <ToolbarButton icon={Italic} />
                  <ToolbarButton icon={Underline} />
                  <div className="w-px h-6 bg-[#94A3B8]/20 mx-2" />
                  <ToolbarButton icon={AlignLeft} />
                  <ToolbarButton icon={AlignCenter} />
                  <ToolbarButton icon={AlignRight} />
                  <div className="w-px h-6 bg-[#94A3B8]/20 mx-2" />
                  <ToolbarButton icon={List} />
                  <ToolbarButton icon={LinkIcon} />
                  <ToolbarButton icon={Code} />
                </div>

                {/* Textarea */}
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write your post content here..."
                  rows="15"
                  className="w-full bg-transparent border-none focus:outline-none resize-none placeholder:text-[#94A3B8]/50"
                />
              </Card>

              {/* Excerpt */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Excerpt</h3>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Brief summary of your post (optional)"
                  rows="3"
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                />
                <p className="text-xs text-[#94A3B8] mt-2">
                  Recommended: 150-160 characters for SEO
                </p>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Publish Settings */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Publish Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                      <option value="scheduled">Scheduled</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Publish Date</label>
                    <input
                      type="date"
                      value={formData.publishedAt}
                      onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="rounded border-[#94A3B8]/30"
                    />
                    <label className="text-sm">Feature this post</label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.allowComments}
                      onChange={(e) => setFormData({ ...formData, allowComments: e.target.checked })}
                      className="rounded border-[#94A3B8]/30"
                    />
                    <label className="text-sm">Allow comments</label>
                  </div>
                </div>
              </Card>

              {/* Featured Image */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Featured Image</h3>
                <ImageUpload onImageUpload={(img) => setFormData({ ...formData, image: img })} />
              </Card>

              {/* Category & Author */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Post Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    >
                      <option value="">Select category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Author</label>
                    <select
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    >
                      <option value="">Select author</option>
                      {authors.map(author => (
                        <option key={author.id} value={author.name}>{author.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </Card>

              {/* Tags */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Tags</h3>
                <TagInput
                  tags={formData.tags}
                  onAddTag={(tag) => setFormData({ ...formData, tags: [...formData.tags, tag] })}
                  onRemoveTag={(tag) => setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) })}
                />
              </Card>

              {/* SEO Preview */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">SEO Preview</h3>
                <div className="bg-[#F8FAFC] dark:bg-[#0B1220] p-4 rounded-lg border border-[#94A3B8]/20">
                  <p className="text-blue-600 text-sm mb-1">
                    {window.location.origin}/blog/{formData.slug || 'untitled'}
                  </p>
                  <p className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-1">
                    {formData.title || "Post Title"}
                  </p>
                  <p className="text-sm text-[#94A3B8]">
                    {formData.excerpt || "Post excerpt will appear here..."}
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}
      </main>
    </motion.div>
  );
}
