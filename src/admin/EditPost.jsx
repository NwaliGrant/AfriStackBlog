/* eslint-disable no-unused-vars */
// src/admin/EditPost.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useParams, useNavigate } from "react-router-dom";
import { 
  ChevronLeft, Save, Image, Tag, User, Calendar,
  Eye, Globe, Lock, Clock, AlertCircle, CheckCircle,
  Bold, Italic, Underline, List, Link as LinkIcon,
  Code, AlignLeft, AlignCenter, AlignRight,
  Upload, X, Plus, Trash2, EyeOff, FileText, Copy,
  Loader2, BookOpen, Mail
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import local data
import { posts } from "../data/posts";
import { authors } from "../data/authors";
import { categories } from "../data/categories";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function EditPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(false);
  const [notFound, setNotFound] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    author: "",
    authorId: "",
    tags: [],
    image: "",
    status: "draft",
    featured: false,
    allowComments: true,
    publishedAt: "",
    updatedAt: ""
  });

  // 🔥 FIXED: Load post data from local posts.js instead of Firebase
  useEffect(() => {
    const loadPost = () => {
      try {
        console.log("Loading post with slug:", slug);
        
        // Find post in local data
        const post = posts.find(p => p.slug === slug);
        
        if (post) {
          // Find author details
          const author = authors.find(a => a.id === post.authorId);
          
          // Update form state with post data
          setFormData({
            title: post.title || "",
            slug: post.slug || "",
            excerpt: post.excerpt || "",
            content: post.content || "",
            category: post.category || "",
            author: author?.name || post.author || "",
            authorId: post.authorId || "",
            tags: post.tags || [],
            image: post.image || "",
            status: post.status || "published",
            featured: post.featured || false,
            allowComments: post.allowComments !== false,
            publishedAt: post.date || "",
            updatedAt: post.updatedAt || post.date || ""
          });
          
          console.log("Post loaded successfully:", post.title);
        } else {
          console.log("No post found with slug:", slug);
          setNotFound(true);
        }
      } catch (error) {
        console.error("Error loading post:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPost();
    }
  }, [slug]);

  // 🔥 FIXED: Save function now just simulates save with local data
  const handleSave = async () => {
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Post saved (locally):", formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      setSaving(false);
      
      // Show success message
      alert("✅ Post updated in local data! (Changes won't persist on refresh)");
    }, 1000);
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

  const handleCopySlug = () => {
    navigator.clipboard.writeText(formData.slug);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E7490]"></div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <FileText className="h-12 w-12 text-[#94A3B8] mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Post Not Found</h2>
          <p className="text-[#94A3B8] mb-6">The post you're trying to edit doesn't exist.</p>
          <Link to="/admin/posts">
            <Button>Back to Posts</Button>
          </Link>
        </Card>
      </div>
    );
  }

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
                <span className="text-[#0E7490] dark:text-[#22C55E]">Edit</span> Post
              </h1>
              <Badge variant="outline" size="sm" className="ml-2">
                <FileText className="h-3 w-3 mr-1" />
                {formData.slug}
              </Badge>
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
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </Button>
              
              <Button size="sm" className="gap-2" onClick={handlePublish} disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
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
            <h1 className="text-3xl font-bold mb-4">{formData.title || "Untitled"}</h1>
            <div className="flex items-center gap-4 text-sm text-[#94A3B8] mb-6">
              <span>By {formData.author || "Unknown"}</span>
              <span>•</span>
              <span>{formData.publishedAt || "No date"}</span>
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
              {formData.content || "No content"}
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
                  <span>Permalink: /blog/{formData.slug}</span>
                  <button 
                    onClick={handleCopySlug}
                    className="p-1 hover:text-[#0E7490] transition-colors"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                </div>
              </Card>

              {/* Content Editor */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Content</h3>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write your post content here..."
                  rows={15}
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] font-mono"
                />
              </Card>

              {/* Excerpt */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Excerpt</h3>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Brief summary of your post"
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                />
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Publish Settings */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Settings</h3>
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
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    >
                      <option value="">Select category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Author</label>
                    <select
                      value={formData.authorId}
                      onChange={(e) => {
                        const author = authors.find(a => a.id === e.target.value);
                        setFormData({ 
                          ...formData, 
                          authorId: e.target.value,
                          author: author?.name || ""
                        });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220]"
                    >
                      <option value="">Select author</option>
                      {authors.map(author => (
                        <option key={author.id} value={author.id}>{author.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Featured Image URL</label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://example.com/image.jpg"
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
            </div>
          </div>
        )}
      </main>
    </motion.div>
  );
}
