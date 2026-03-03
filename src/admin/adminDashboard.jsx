/* eslint-disable no-unused-vars */
// src/admin/adminDashboard.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { 
  BookOpen, Users, MessageCircle, Eye, TrendingUp, 
  Plus, Tag, Settings, LogOut, Edit, Trash2, 
  CheckCircle, XCircle, Clock, Calendar, ChevronRight,
  BarChart3, PieChart, Activity, Download, RefreshCw,
  Globe, Award, Heart, Star, AlertCircle, Filter,
  FileText  
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { posts, getPostBySlug, getLatestPosts } from "../data/posts";
import { categories, getCategoryStats, getMostPopularCategory } from "../data/categories";
import { authors, getTopAuthors, getAuthorStats } from "../data/authors";
import { comments, getCommentStats, getRecentComments } from "../data/comments";
import { getSiteStats } from "../data/index";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Stat Card Component
function StatCard({ title, value, icon: Icon, change, color = "primary" }) {
  const colors = {
    primary: "from-[#0E7490] to-[#22C55E]",
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
    orange: "from-orange-500 to-orange-600"
  };

  return (
    <motion.div variants={fadeInUp}>
      <Card className="p-6 hover:shadow-xl transition-all group">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm text-[#94A3B8] mb-1">{title}</p>
            <p className="text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">{value}</p>
          </div>
          <div className={`p-3 bg-gradient-to-r ${colors[color]} rounded-xl group-hover:scale-110 transition-transform`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
        {change && (
          <div className="flex items-center gap-2 text-sm">
            <span className={change > 0 ? "text-green-500" : "text-red-500"}>
              {change > 0 ? "+" : ""}{change}%
            </span>
            <span className="text-[#94A3B8]">vs last month</span>
          </div>
        )}
      </Card>
    </motion.div>
  );
}

// Recent Activity Component
function RecentActivity({ activities }) {
  const getIcon = (type) => {
    switch(type) {
      case 'post': return <BookOpen className="h-4 w-4 text-[#0E7490]" />;
      case 'comment': return <MessageCircle className="h-4 w-4 text-[#22C55E]" />;
      case 'user': return <Users className="h-4 w-4 text-purple-500" />;
      default: return <Activity className="h-4 w-4 text-[#94A3B8]" />;
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3 p-3 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg border border-[#94A3B8]/20"
          >
            <div className="p-2 bg-[#0E7490]/10 rounded-lg">
              {getIcon(activity.type)}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">
                {activity.content}
              </p>
              <p className="text-xs text-[#94A3B8] flex items-center gap-2 mt-1">
                <Clock className="h-3 w-3" />
                {activity.time}
              </p>
            </div>
            <Badge variant="outline" size="sm">{activity.type}</Badge>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// Quick Actions Component
function QuickActions() {
const actions = [
  { icon: Plus, label: "New Post", to: "/admin/posts/new", color: "primary" },
  { icon: FileText, label: "All Posts", to: "/admin/posts", color: "blue" },
  { icon: BarChart3, label: "Analytics", to: "/admin/analytics", color: "purple" },
  { icon: Tag, label: "Categories", to: "/admin/categories", color: "green" },
  { icon: MessageCircle, label: "Comments", to: "/admin/comments", color: "orange" },
  { icon: Users, label: "Authors", to: "/admin/authors", color: "pink" },
  { icon: Settings, label: "Settings", to: "/admin/settings", color: "gray" }
];

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {actions.map((action, index) => (
          <motion.div
            key={action.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to={action.to}>
              <div className="p-4 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg border border-[#94A3B8]/20 hover:border-[#0E7490] transition-all text-center group">
                <div className={`p-2 bg-gradient-to-r from-[#0E7490] to-[#22C55E] rounded-lg mx-auto mb-2 w-fit group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-xs text-[#0B1220] dark:text-[#F8FAFC]">
                  {action.label}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// Recent Posts Table
function RecentPosts({ posts }) {
  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC]">
          Recent Posts
        </h3>
        <Link to="/admin/posts">
          <Button variant="ghost" size="sm" className="gap-1">
            View all <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-[#94A3B8] border-b border-[#94A3B8]/20">
              <th className="pb-3">Title</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Author</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => (
              <motion.tr
                key={post.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-[#94A3B8]/10 last:border-0"
              >
                <td className="py-3">
                  <span className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">
                    {post.title.substring(0, 30)}...
                  </span>
                </td>
                <td className="py-3">
                  <Badge variant="outline" size="sm">
                    {post.category}
                  </Badge>
                </td>
                <td className="py-3 text-sm text-[#94A3B8]">{post.author.name}</td>
                <td className="py-3 text-sm text-[#94A3B8]">{post.date}</td>
                <td className="py-3">
                  <Badge variant="success" size="sm" className="bg-green-500/10 text-green-500">
                    Published
                  </Badge>
                </td>
                <td className="py-3">
                  <div className="flex gap-2">
                    <button className="p-1 hover:text-[#0E7490] transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="p-1 hover:text-red-500 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

// Category Distribution Chart
function CategoryDistribution({ data }) {
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
        Category Distribution
      </h3>
      <div className="space-y-3">
        {Object.entries(data).map(([cat, count]) => (
          <div key={cat}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-[#94A3B8]">{cat}</span>
              <span className="font-medium text-[#0B1220] dark:text-[#F8FAFC]">{count}</span>
            </div>
            <div className="w-full h-2 bg-[#94A3B8]/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(count / total) * 100}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-[#0E7490] to-[#22C55E] rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// Main Dashboard Component
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [dateRange, setDateRange] = useState("week");
  
  // Get real stats from data files
  const stats = getSiteStats();
  const categoryStats = getCategoryStats();
  const authorStats = getAuthorStats();
  const commentStats = getCommentStats();
  const recentPosts = getLatestPosts(5);
  const recentCommentsList = getRecentComments(5);
  
  // Prepare category distribution
  const categoryDistribution = stats.categories.distribution;
  
  // Prepare recent activities
  const activities = [
    ...recentPosts.map(p => ({
      type: 'post',
      content: `New post: "${p.title.substring(0, 30)}..."`,
      time: p.date
    })),
    ...recentCommentsList.map(c => ({
      type: 'comment',
      content: `New comment from ${c.author.name}`,
      time: c.date
    }))
  ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/admin/login");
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
              <h1 className="text-2xl font-bold">
                <span className="text-[#0E7490] dark:text-[#22C55E]">Admin</span> Dashboard
              </h1>
              <Badge variant="primary" size="sm" className="ml-2">
                v1.0.0
              </Badge>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Date Range Selector */}
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
              >
                <option value="day">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              
              {/* Refresh Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={refreshing}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              
              {/* Logout Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Message */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-2">
            Welcome back, Admin! 👋
          </h2>
          <p className="text-[#94A3B8]">
            Here's what's happening with your blog today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <StatCard 
            title="Total Posts" 
            value={stats.posts.total} 
            icon={BookOpen}
            change={12}
            color="primary"
          />
          <StatCard 
            title="Total Authors" 
            value={stats.authors.total} 
            icon={Users}
            change={8}
            color="blue"
          />
          <StatCard 
            title="Total Comments" 
            value={stats.comments.total} 
            icon={MessageCircle}
            change={-3}
            color="green"
          />
          <StatCard 
            title="Total Views" 
            value={(stats.posts.totalViews / 1000).toFixed(1) + 'K'} 
            icon={Eye}
            change={24}
            color="purple"
          />
        </motion.div>

        {/* Second Row Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <StatCard 
            title="Avg. Likes" 
            value={stats.posts.averageLikes} 
            icon={Heart}
            change={5}
            color="orange"
          />
          <StatCard 
            title="Categories" 
            value={stats.categories.total} 
            icon={Tag}
            change={0}
            color="pink"
          />
          <StatCard 
            title="Avg. Read Time" 
            value={stats.posts.averageReadTime + ' min'} 
            icon={Clock}
            change={-2}
            color="indigo"
          />
          <StatCard 
            title="Engagement" 
            value={stats.comments.totalEngagement} 
            icon={Activity}
            change={15}
            color="teal"
          />
        </motion.div>

        {/* Charts and Activity */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Category Distribution */}
          <div className="lg:col-span-1">
            <CategoryDistribution data={categoryDistribution} />
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <RecentActivity activities={activities} />
          </div>
        </div>

        {/* Recent Posts Table */}
        <div className="mb-8">
          <RecentPosts posts={recentPosts} />
        </div>

        {/* Quick Actions and Additional Stats */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <QuickActions />
          </div>

          {/* Additional Stats */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
                Blog Performance
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg">
                  <p className="text-2xl font-bold text-[#0E7490]">
                    {((stats.posts.totalLikes / stats.posts.total) || 0).toFixed(0)}
                  </p>
                  <p className="text-xs text-[#94A3B8]">Avg Likes/Post</p>
                </div>
                <div className="text-center p-4 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg">
                  <p className="text-2xl font-bold text-[#22C55E]">
                    {((stats.comments.total / stats.posts.total) || 0).toFixed(1)}
                  </p>
                  <p className="text-xs text-[#94A3B8]">Comments/Post</p>
                </div>
                <div className="text-center p-4 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg">
                  <p className="text-2xl font-bold text-purple-500">
                    {stats.authors.featuredCount}
                  </p>
                  <p className="text-xs text-[#94A3B8]">Featured Authors</p>
                </div>
                <div className="text-center p-4 bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg">
                  <p className="text-2xl font-bold text-orange-500">
                    {stats.categories.mostPopular || 'N/A'}
                  </p>
                  <p className="text-xs text-[#94A3B8]">Top Category</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </motion.div>
  );
}
