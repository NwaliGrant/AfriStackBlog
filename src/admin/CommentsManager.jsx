/* eslint-disable no-unused-vars */
// src/admin/CommentsManager.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  MessageCircle, CheckCircle, XCircle, Flag, Trash2, 
  ChevronLeft, Search, Filter, Eye, EyeOff, Clock,
  User, Mail, Calendar, ThumbsUp, Reply, MoreVertical,
  Check, AlertCircle, Download, Archive, Star
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { comments, getCommentStats, formatCommentDate } from "../data/comments";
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

// Comment Row Component
function CommentRow({ comment, onApprove, onReject, onDelete, onFlag, index }) {
  const [expanded, setExpanded] = useState(false);
  const [showActions, setShowActions] = useState(false);
  
  // Find the post this comment belongs to
  const post = posts.find(p => p.slug === comment.postSlug);
  
  const statusColors = {
    approved: "text-green-500 bg-green-500/10",
    pending: "text-yellow-500 bg-yellow-500/10",
    flagged: "text-red-500 bg-red-500/10",
    spam: "text-gray-500 bg-gray-500/10"
  };

  const statusIcons = {
    approved: CheckCircle,
    pending: Clock,
    flagged: Flag,
    spam: AlertCircle
  };

  const StatusIcon = statusIcons[comment.status || "pending"];

  return (
    <motion.div
      variants={fadeInUp}
      className="border-b border-[#94A3B8]/10 last:border-0 hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 transition-colors"
    >
      <div className="p-4">
        {/* Comment Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            {/* Author Avatar */}
            <img 
              src={comment.author.avatar} 
              alt={comment.author.name}
              className="w-10 h-10 rounded-full"
            />
            
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#0B1220] dark:text-[#F8FAFC]">
                  {comment.author.name}
                </span>
                {comment.author.badge && (
                  <Badge variant="accent" size="sm">
                    {comment.author.badge}
                  </Badge>
                )}
                <span className="text-xs text-[#94A3B8]">•</span>
                <span className="text-xs text-[#94A3B8]">
                  {formatCommentDate(comment.date)}
                </span>
              </div>
              
              <div className="flex items-center gap-3 text-xs text-[#94A3B8] mt-1">
                <span className="flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  {comment.author.email || "user@example.com"}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="h-3 w-3" />
                  On: {post?.title || "Unknown post"}
                </span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${statusColors[comment.status || "pending"]}`}>
              <StatusIcon className="h-3 w-3" />
              <span className="capitalize">{comment.status || "pending"}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-1">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onApprove(comment)}
                className="p-1.5 hover:text-green-500 transition-colors"
                title="Approve"
              >
                <CheckCircle className="h-4 w-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onReject(comment)}
                className="p-1.5 hover:text-yellow-500 transition-colors"
                title="Reject"
              >
                <XCircle className="h-4 w-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onFlag(comment)}
                className="p-1.5 hover:text-red-500 transition-colors"
                title="Flag as spam"
              >
                <Flag className="h-4 w-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onDelete(comment)}
                className="p-1.5 hover:text-red-600 transition-colors"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowActions(!showActions)}
                className="p-1.5 hover:text-[#94A3B8] transition-colors"
              >
                <MoreVertical className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Comment Content */}
        <div className="ml-13 pl-13">
          <p className="text-[#0B1220] dark:text-[#F8FAFC] mb-3">
            {comment.content}
          </p>

          {/* Comment Stats */}
          <div className="flex items-center gap-4 text-sm text-[#94A3B8]">
            <span className="flex items-center gap-1">
              <ThumbsUp className="h-4 w-4" />
              {comment.likes} likes
            </span>
            <span className="flex items-center gap-1">
              <Reply className="h-4 w-4" />
              {comment.replies?.length || 0} replies
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(comment.date).toLocaleString()}
            </span>
          </div>

          {/* Replies Section */}
          {comment.replies?.length > 0 && (
            <div className="mt-3">
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-sm text-[#0E7490] hover:underline flex items-center gap-1"
              >
                <Reply className="h-3 w-3" />
                {expanded ? 'Hide' : 'Show'} {comment.replies.length} replies
              </button>

              <AnimatePresence>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 space-y-3"
                  >
                    {comment.replies.map((reply, idx) => (
                      <div key={idx} className="ml-6 p-3 bg-[#F8FAFC] dark:bg-[#0B1220]/50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <img 
                            src={reply.author.avatar} 
                            alt={reply.author.name}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-sm font-medium">{reply.author.name}</span>
                          <span className="text-xs text-[#94A3B8]">{formatCommentDate(reply.date)}</span>
                        </div>
                        <p className="text-sm text-[#94A3B8]">{reply.content}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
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
                <Eye className="h-4 w-4" /> Mark as read
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                <Archive className="h-4 w-4" /> Archive
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-[#F8FAFC] dark:hover:bg-[#0B1220]/50 flex items-center gap-2">
                <Star className="h-4 w-4" /> Mark as important
              </button>
              <hr className="border-[#94A3B8]/20 my-1" />
              <button className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-500/10 flex items-center gap-2">
                <Trash2 className="h-4 w-4" /> Delete permanently
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Stats Card Component
function StatCard({ title, value, icon: Icon, color, change }) {
  return (
    <Card className="p-4 hover:shadow-lg transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#94A3B8]">{title}</p>
          <p className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mt-1">{value}</p>
          {change && (
            <p className="text-xs text-green-500 mt-1">+{change} this week</p>
          )}
        </div>
        <div className={`p-3 bg-gradient-to-r ${color} rounded-xl`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </Card>
  );
}

// Filter Bar Component
function FilterBar({ filters, setFilters }) {
  return (
    <Card className="p-4">
      <div className="flex flex-wrap gap-4 items-center">
        {/* Search */}
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search comments..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
          />
        </div>

        {/* Status Filter */}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
        >
          <option value="all">All Status</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="flagged">Flagged</option>
          <option value="spam">Spam</option>
        </select>

        {/* Post Filter */}
        <select
          value={filters.post}
          onChange={(e) => setFilters({ ...filters, post: e.target.value })}
          className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
        >
          <option value="all">All Posts</option>
          {posts.map(post => (
            <option key={post.slug} value={post.slug}>{post.title.substring(0, 30)}...</option>
          ))}
        </select>

        {/* Date Filter */}
        <select
          value={filters.date}
          onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>
    </Card>
  );
}

// Main Comments Manager Component
export default function CommentsManager() {
  const [commentList, setCommentList] = useState(comments);
  const [selectedComments, setSelectedComments] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    post: "all",
    date: "all"
  });

  // Get comment stats
  const stats = getCommentStats();

  // Filter comments
  const filteredComments = commentList
    .filter(comment => {
      if (filters.search && !comment.content.toLowerCase().includes(filters.search.toLowerCase()) &&
          !comment.author.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      if (filters.status !== "all" && comment.status !== filters.status) return false;
      if (filters.post !== "all" && comment.postSlug !== filters.post) return false;
      
      // Date filtering
      if (filters.date !== "all") {
        const commentDate = new Date(comment.date);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const weekAgo = new Date(now.setDate(now.getDate() - 7));
        const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
        const yearAgo = new Date(now.setFullYear(now.getFullYear() - 1));

        switch(filters.date) {
          case "today":
            return commentDate >= today;
          case "week":
            return commentDate >= weekAgo;
          case "month":
            return commentDate >= monthAgo;
          case "year":
            return commentDate >= yearAgo;
          default:
            return true;
        }
      }
      return true;
    });

  const handleApprove = (comment) => {
    setCommentList(prev => 
      prev.map(c => c.id === comment.id ? { ...c, status: "approved" } : c)
    );
  };

  const handleReject = (comment) => {
    setCommentList(prev => 
      prev.map(c => c.id === comment.id ? { ...c, status: "pending" } : c)
    );
  };

  const handleFlag = (comment) => {
    setCommentList(prev => 
      prev.map(c => c.id === comment.id ? { ...c, status: "flagged" } : c)
    );
  };

  const handleDelete = (comment) => {
    if (window.confirm(`Delete comment by ${comment.author.name}?`)) {
      setCommentList(prev => prev.filter(c => c.id !== comment.id));
    }
  };

  const handleBulkApprove = () => {
    setCommentList(prev => 
      prev.map(c => selectedComments.includes(c.id) ? { ...c, status: "approved" } : c)
    );
    setSelectedComments([]);
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Delete ${selectedComments.length} comments?`)) {
      setCommentList(prev => prev.filter(c => !selectedComments.includes(c.id)));
      setSelectedComments([]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedComments.length === filteredComments.length) {
      setSelectedComments([]);
    } else {
      setSelectedComments(filteredComments.map(c => c.id));
    }
  };

  const toggleSelectComment = (id) => {
    if (selectedComments.includes(id)) {
      setSelectedComments(prev => prev.filter(cId => cId !== id));
    } else {
      setSelectedComments(prev => [...prev, id]);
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
                <span className="text-[#0E7490] dark:text-[#22C55E]">Comments</span> Manager
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              
              <Button size="sm" className="gap-2" onClick={() => setFilters({ search: "", status: "all", post: "all", date: "all" })}>
                <Filter className="h-4 w-4" />
                Reset Filters
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <StatCard title="Total Comments" value={stats.totalComments} icon={MessageCircle} color="from-[#0E7490] to-[#22C55E]" />
          <StatCard title="Approved" value={commentList.filter(c => c.status === "approved").length} icon={CheckCircle} color="from-green-500 to-green-600" change="+12" />
          <StatCard title="Pending" value={commentList.filter(c => c.status === "pending").length} icon={Clock} color="from-yellow-500 to-yellow-600" />
          <StatCard title="Flagged" value={commentList.filter(c => c.status === "flagged").length} icon={Flag} color="from-red-500 to-red-600" />
          <StatCard title="Total Replies" value={stats.totalReplies} icon={Reply} color="from-purple-500 to-purple-600" />
        </motion.div>

        {/* Filter Bar */}
        <FilterBar filters={filters} setFilters={setFilters} />

        {/* Bulk Actions */}
        {selectedComments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-[#0E7490]/10 rounded-lg flex items-center justify-between"
          >
            <span className="text-sm font-medium">
              {selectedComments.length} comments selected
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2" onClick={handleBulkApprove}>
                <CheckCircle className="h-4 w-4" />
                Approve All
              </Button>
              <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:text-red-600" onClick={handleBulkDelete}>
                <Trash2 className="h-4 w-4" />
                Delete All
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSelectedComments([])}>
                Cancel
              </Button>
            </div>
          </motion.div>
        )}

        {/* Comments List */}
        <Card className="mt-6 overflow-hidden">
          {/* Select All Header */}
          <div className="p-4 border-b border-[#94A3B8]/20 bg-[#F8FAFC] dark:bg-[#0B1220]/50">
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={selectedComments.length === filteredComments.length && filteredComments.length > 0}
                onChange={toggleSelectAll}
                className="rounded border-[#94A3B8]/30"
              />
              <span className="text-sm font-medium">Select All</span>
              <span className="text-sm text-[#94A3B8]">
                ({filteredComments.length} comments)
              </span>
            </div>
          </div>

          {/* Comments */}
          <div className="divide-y divide-[#94A3B8]/10">
            {filteredComments.map((comment, index) => (
              <div key={comment.id} className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <input
                    type="checkbox"
                    checked={selectedComments.includes(comment.id)}
                    onChange={() => toggleSelectComment(comment.id)}
                    className="rounded border-[#94A3B8]/30"
                  />
                </div>
                <div className="ml-12">
                  <CommentRow
                    comment={comment}
                    index={index}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onDelete={handleDelete}
                    onFlag={handleFlag}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredComments.length === 0 && (
            <div className="text-center py-16">
              <MessageCircle className="h-12 w-12 text-[#94A3B8] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                No comments found
              </h3>
              <p className="text-[#94A3B8]">
                Try adjusting your filters
              </p>
            </div>
          )}
        </Card>
      </main>
    </motion.div>
  );
}
