/* eslint-disable no-unused-vars */
// src/pages/BlogPost.jsx
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, Heart, Bookmark, Share2, MessageCircle, ArrowLeft, Twitter, Linkedin, Mail } from "lucide-react";

// Import data
import { posts } from "../data/posts";
import { authors } from "../data/authors";
import { categories } from "../data/categories";

// Import components
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";

// Mock comments with better data
const mockComments = [
  {
    commentId: 1,
    author: "Adekunle Gold",
    authorAvatar: "https://i.pravatar.cc/150?img=1",
    content: "This article completely changed how I think about React 19. The server components are a game-changer!",
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    likes: 24
  },
  {
    commentId: 2,
    author: "Chioma Okafor",
    authorAvatar: "https://i.pravatar.cc/150?img=2",
    content: "Thanks for this deep dive! The Actions feature will simplify so much of my form handling code.",
    createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    likes: 12
  },
  {
    commentId: 3,
    author: "Musa Ibrahim",
    authorAvatar: "https://i.pravatar.cc/150?img=3",
    content: "Has anyone tried the new use() hook in production? Would love to hear about performance implications.",
    createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    likes: 8
  }
];

export default function BlogPost() {
  const { slug } = useParams();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  // Find the actual post from your data
  const post = posts.find(p => p.slug === slug);
  
  // Find category details
  const category = categories.find(c => c.id === post?.category);
  
  // Find author details
  const author = authors.find(a => a.id === post?.authorId);

  // Get related posts (same category, excluding current)
  const relatedPosts = posts
    .filter(p => p.category === post?.category && p.slug !== slug)
    .slice(0, 3);

  useEffect(() => {
    // Simulate fetching comments
    setComments(mockComments);
    setLoading(false);
    
    // Scroll to top on post load
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0E7490]"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1220]">
        <Card className="p-8 text-center max-w-md">
          <h1 className="text-2xl font-bold mb-4 text-[#0B1220] dark:text-[#F8FAFC]">Post Not Found</h1>
          <p className="text-[#94A3B8] mb-6">The article you're looking for doesn't exist or may have been moved.</p>
          <Link to="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatCommentDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]"
    >
      {/* Hero Image with Overlay */}
      {post.image && (
        <div className="w-full h-[50vh] relative">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/50 to-transparent" />
        </div>
      )}

      {/* Main Content Container */}
      <div className="container mx-auto px-4 relative">
        {/* Back Button - Positioned absolutely if there's an image */}
        <div className={`${post.image ? 'absolute top-8 left-4 md:left-8 z-10' : 'pt-8'}`}>
          <Link to="/blog">
            <Button 
              variant={post.image ? "default" : "ghost"} 
              size="sm" 
              className={`gap-2 ${post.image ? 'bg-[#0B1220]/80 text-[#F8FAFC] hover:bg-[#0B1220]' : ''}`}
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Button>
          </Link>
        </div>

        {/* Article Content - Centered with max-width for readability */}
        <article className="max-w-3xl mx-auto py-12">
          {/* Category Badge */}
          {category && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <Badge variant="accent" className="inline-flex items-center gap-2 px-4 py-2 text-sm">
                <span>{category.icon}</span>
                {category.name}
              </Badge>
            </motion.div>
          )}

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-6 leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Author and Meta */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 mb-8 pb-6 border-b border-[#94A3B8]/20"
          >
            {author && (
              <div className="flex items-center gap-3">
                {author.avatar ? (
                  <img src={author.avatar} alt={author.name} className="w-10 h-10 rounded-full" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#0E7490]/20 flex items-center justify-center">
                    <span className="text-[#0E7490] font-semibold">{author.name[0]}</span>
                  </div>
                )}
                <div>
                  <p className="font-medium text-[#0B1220] dark:text-[#F8FAFC]">{author.name}</p>
                  <p className="text-xs text-[#94A3B8]">{author.role || 'Contributor'}</p>
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-4 text-sm text-[#94A3B8]">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
          </motion.div>

          {/* Post Content - Improved readability */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="prose prose-lg max-w-none text-[#2D3A4A] dark:text-[#E2E8F0] prose-headings:text-[#0B1220] dark:prose-headings:text-[#F8FAFC] prose-strong:text-[#0E7490] dark:prose-strong:text-[#22C55E] prose-a:text-[#0E7490] dark:prose-a:text-[#22C55E] mb-12"
          >
            {post.content ? (
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            ) : (
              <>
                <p className="text-lg leading-relaxed mb-6">{post.excerpt}</p>
                <p className="leading-relaxed mb-4">
                  React 19 introduces a paradigm shift in how we think about React applications. 
                  The introduction of Server Components allows developers to render React components 
                  on the server, significantly improving initial page load times and SEO performance.
                </p>
                <h2 className="text-2xl font-bold mt-8 mb-4">Server Components: A New Era</h2>
                <p className="leading-relaxed mb-4">
                  Server Components enable you to fetch data and render components on the server, 
                  reducing the JavaScript bundle size sent to the client. This means faster page loads 
                  and better Core Web Vitals scores.
                </p>
                <h2 className="text-2xl font-bold mt-8 mb-4">Actions: Simplified Form Handling</h2>
                <p className="leading-relaxed mb-4">
                  The new Actions feature provides built-in support for form submissions and data mutations. 
                  No more manual event handling or complex state management for forms!
                </p>
                <pre className="bg-[#0B1220] text-[#F8FAFC] p-4 rounded-lg overflow-x-auto my-6">
                  <code>{`// Example of React 19 Actions
function CreatePost() {
  async function createPost(formData) {
    'use server';
    await savePost(formData);
  }
  
  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">Create</button>
    </form>
  );
}`}</code>
                </pre>
                <h2 className="text-2xl font-bold mt-8 mb-4">The use() Hook</h2>
                <p className="leading-relaxed mb-4">
                  The new use() hook simplifies working with promises and async operations directly 
                  in your components, reducing boilerplate and improving readability.
                </p>
              </>
            )}
          </motion.div>

          {/* Engagement Bar - Improved styling */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-6 mb-8 py-6 border-y border-[#94A3B8]/20"
          >
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                liked 
                  ? 'text-[#E11D48] bg-[#E11D48]/10' 
                  : 'text-[#94A3B8] hover:text-[#E11D48] hover:bg-[#E11D48]/5'
              }`}
            >
              <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} />
              <span className="font-medium">{liked ? post.likes + 1 : post.likes || 2156}</span>
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setBookmarked(!bookmarked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                bookmarked 
                  ? 'text-[#0E7490] bg-[#0E7490]/10' 
                  : 'text-[#94A3B8] hover:text-[#0E7490] hover:bg-[#0E7490]/5'
              }`}
            >
              <Bookmark className={`h-5 w-5 ${bookmarked ? 'fill-current' : ''}`} />
              <span className="font-medium">{bookmarked ? post.bookmarks + 1 : post.bookmarks || 789}</span>
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-[#94A3B8] hover:text-[#0E7490] hover:bg-[#0E7490]/5 transition-all"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="font-medium">{comments.length}</span>
            </motion.button>

            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm text-[#94A3B8]">Share:</span>
              <motion.a 
                whileHover={{ scale: 1.1 }}
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-[#94A3B8] hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10 transition-all"
              >
                <Twitter className="h-4 w-4" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1 }}
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-[#94A3B8] hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1 }}
                href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`Check out this article: ${window.location.href}`)}`}
                className="p-2 rounded-full text-[#94A3B8] hover:text-[#EA4335] hover:bg-[#EA4335]/10 transition-all"
              >
                <Mail className="h-4 w-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Comments Section - Improved styling */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-8 flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-[#0E7490]" />
              Discussion ({comments.length})
            </h2>
            
            {/* Comments List */}
            <div className="space-y-6 mb-8">
              {comments.map((comment, index) => (
                <motion.div
                  key={comment.commentId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 hover:shadow-md transition-shadow">
                    <div className="flex gap-4">
                      {/* Avatar */}
                      <img 
                        src={comment.authorAvatar} 
                        alt={comment.author}
                        className="w-10 h-10 rounded-full"
                      />
                      
                      <div className="flex-1">
                        {/* Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="font-semibold text-[#0B1220] dark:text-[#F8FAFC]">
                            {comment.author}
                          </span>
                          <span className="text-xs text-[#94A3B8]">
                            {formatCommentDate(comment.createdAt)}
                          </span>
                        </div>
                        
                        {/* Content */}
                        <p className="text-[#4A5A6E] dark:text-[#CBD5E1] mb-3">
                          {comment.content}
                        </p>
                        
                        {/* Actions */}
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#0E7490] transition-colors">
                            <Heart className="h-3 w-3" />
                            <span>{comment.likes}</span>
                          </button>
                          <button className="text-xs text-[#94A3B8] hover:text-[#0E7490] transition-colors">
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Comment Form */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-[#0B1220] dark:text-[#F8FAFC]">
                Join the conversation
              </h3>
              <div className="flex gap-4">
                <img 
                  src="https://i.pravatar.cc/150?img=7" 
                  alt="Your avatar"
                  className="w-10 h-10 rounded-full hidden sm:block"
                />
                <div className="flex-1">
                  <textarea
                    className="w-full px-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:outline-none focus:border-[#0E7490] transition-colors mb-3"
                    rows="3"
                    placeholder="Share your thoughts..."
                  />
                  <div className="flex justify-end">
                    <Button>Post Comment</Button>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-8 border-t border-[#94A3B8]/20">
              <h2 className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-8">
                You might also like
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map(related => (
                  <Link key={related.id} to={`/blog/${related.slug}`}>
                    <Card className="overflow-hidden hover:shadow-xl transition-all h-full group">
                      {related.image && (
                        <div className="h-40 overflow-hidden">
                          <img 
                            src={related.image} 
                            alt={related.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="p-4">
                        <Badge variant="accent" size="sm" className="mb-2">
                          {related.category}
                        </Badge>
                        <h3 className="font-semibold mb-2 text-[#0B1220] dark:text-[#F8FAFC] group-hover:text-[#0E7490] dark:group-hover:text-[#22C55E] transition-colors line-clamp-2">
                          {related.title}
                        </h3>
                        <p className="text-sm text-[#94A3B8]">{formatDate(related.date)}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </motion.div>
  );
}
