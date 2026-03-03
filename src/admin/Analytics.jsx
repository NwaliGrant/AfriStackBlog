/* eslint-disable no-unused-vars */
// src/admin/Analytics.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ChevronLeft, Calendar, TrendingUp, TrendingDown,
  Eye, MessageCircle, Heart, Bookmark, Users,
  Download, RefreshCw, Filter, BarChart3, PieChart,
  Activity, Clock, Globe, Award, Zap, Target
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Import data
import { posts } from "../data/posts";
import { comments } from "../data/comments";
import { authors } from "../data/authors";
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
      staggerChildren: 0.05
    }
  }
};

// Stat Card Component
function StatCard({ title, value, change, icon: Icon, color, trend }) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-[#94A3B8] mb-1">{title}</p>
          <p className="text-3xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">{value}</p>
        </div>
        <div className={`p-3 bg-gradient-to-r ${color} rounded-xl`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-2">
          {trend === 'up' ? (
            <TrendingUp className="h-4 w-4 text-green-500" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-500" />
          )}
          <span className={`text-sm ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
            {change}% vs last month
          </span>
        </div>
      )}
    </Card>
  );
}

// Chart Component (simulated)
function ChartCard({ title, children }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">{title}</h3>
      {children}
    </Card>
  );
}

// Bar Chart Simulation
function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.value));
  
  return (
    <div className="space-y-3">
      {data.map((item, index) => (
        <div key={index} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-[#94A3B8]">{item.label}</span>
            <span className="font-medium text-[#0B1220] dark:text-[#F8FAFC]">{item.value}</span>
          </div>
          <div className="w-full h-2 bg-[#94A3B8]/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(item.value / max) * 100}%` }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className="h-full bg-gradient-to-r from-[#0E7490] to-[#22C55E] rounded-full"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// Fixed Pie Chart Component (no mutation)
function PieChartSim({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Calculate angles without mutation
  const segments = data.reduce((acc, item, index) => {
    const percentage = (item.value / total) * 100;
    const startAngle = index === 0 ? 0 : acc[index - 1].endAngle;
    const endAngle = startAngle + percentage * 3.6;
    
    acc.push({
      ...item,
      startAngle,
      endAngle,
      percentage
    });
    
    return acc;
  }, []);
  
  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32">
        <svg viewBox="0 0 100 100" className="transform -rotate-90">
          {segments.map((segment, index) => {
            const x1 = 50 + 40 * Math.cos((segment.startAngle * Math.PI) / 180);
            const y1 = 50 + 40 * Math.sin((segment.startAngle * Math.PI) / 180);
            const x2 = 50 + 40 * Math.cos((segment.endAngle * Math.PI) / 180);
            const y2 = 50 + 40 * Math.sin((segment.endAngle * Math.PI) / 180);
            
            const largeArc = segment.percentage > 50 ? 1 : 0;
            
            return (
              <path
                key={index}
                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={segment.color}
                stroke="white"
                strokeWidth="1"
              />
            );
          })}
        </svg>
      </div>
      <div className="space-y-2">
        {segments.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-sm text-[#94A3B8]">{item.label}</span>
            <span className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">
              {item.percentage.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Top Posts Table
function TopPostsTable({ posts }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
        Top Performing Posts
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-[#94A3B8] border-b border-[#94A3B8]/20">
              <th className="pb-3">Title</th>
              <th className="pb-3">Views</th>
              <th className="pb-3">Likes</th>
              <th className="pb-3">Comments</th>
              <th className="pb-3">Engagement</th>
            </tr>
          </thead>
          <tbody>
            {posts.slice(0, 5).map((post, index) => {
              const postComments = comments.filter(c => c.postSlug === post.slug).length;
              const views = parseInt(post.views.replace('k', '')) * 1000;
              const engagement = ((post.likes + postComments) / views * 100).toFixed(1);
              
              return (
                <tr key={post.slug} className="border-b border-[#94A3B8]/10 last:border-0">
                  <td className="py-3">
                    <span className="text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC]">
                      {post.title.substring(0, 40)}...
                    </span>
                  </td>
                  <td className="py-3 text-sm text-[#94A3B8]">{post.views}</td>
                  <td className="py-3 text-sm text-[#94A3B8]">{post.likes}</td>
                  <td className="py-3 text-sm text-[#94A3B8]">{postComments}</td>
                  <td className="py-3">
                    <Badge variant="outline" size="sm">
                      {engagement}%
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

// Main Analytics Component
export default function Analytics() {
  const [dateRange, setDateRange] = useState("month");
  const [refreshing, setRefreshing] = useState(false);
  
  const stats = getSiteStats();
  
  // Calculate additional metrics
  const totalComments = comments.length;
  const totalReplies = comments.reduce((sum, c) => sum + (c.replies?.length || 0), 0);
  const avgCommentsPerPost = (totalComments / posts.length).toFixed(1);
  const totalViews = posts.reduce((sum, p) => {
    const views = p.views.replace('k', '');
    return sum + (parseFloat(views) * 1000);
  }, 0);
  const engagementRate = ((stats.posts.totalLikes + totalComments) / totalViews * 100).toFixed(1);
  
  // Category distribution for pie chart
  const categoryData = Object.entries(stats.categories.distribution).map(([label, value], index) => ({
    label,
    value,
    color: `hsl(${index * 45}, 70%, 50%)`
  }));

  // Daily views data (simulated)
  const dailyViews = [
    { label: "Mon", value: 1250 },
    { label: "Tue", value: 1450 },
    { label: "Wed", value: 1800 },
    { label: "Thu", value: 1650 },
    { label: "Fri", value: 1900 },
    { label: "Sat", value: 2100 },
    { label: "Sun", value: 1950 }
  ];

  // Top categories by posts
  const topCategories = Object.entries(stats.categories.distribution)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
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
                <span className="text-[#0E7490] dark:text-[#22C55E]">Analytics</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Date Range Selector */}
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-sm"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
                <option value="all">All Time</option>
              </select>
              
              <Button variant="outline" size="sm" onClick={handleRefresh} disabled={refreshing}>
                <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Key Metrics */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <StatCard
            title="Total Views"
            value={totalViews.toLocaleString()}
            change="+12.5"
            trend="up"
            icon={Eye}
            color="from-[#0E7490] to-[#22C55E]"
          />
          <StatCard
            title="Total Likes"
            value={stats.posts.totalLikes.toLocaleString()}
            change="+8.3"
            trend="up"
            icon={Heart}
            color="from-red-500 to-pink-500"
          />
          <StatCard
            title="Comments"
            value={totalComments + totalReplies}
            change="-2.1"
            trend="down"
            icon={MessageCircle}
            color="from-green-500 to-emerald-500"
          />
          <StatCard
            title="Engagement Rate"
            value={`${engagementRate}%`}
            change="+5.7"
            trend="up"
            icon={Activity}
            color="from-purple-500 to-indigo-500"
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
            title="Avg. Likes/Post"
            value={stats.posts.averageLikes}
            change="+3.2"
            trend="up"
            icon={Target}
            color="from-blue-500 to-cyan-500"
          />
          <StatCard
            title="Avg. Comments/Post"
            value={avgCommentsPerPost}
            change="+1.8"
            trend="up"
            icon={MessageCircle}
            color="from-orange-500 to-amber-500"
          />
          <StatCard
            title="Active Authors"
            value={authors.filter(a => a.articles > 0).length}
            change="0"
            trend="up"
            icon={Users}
            color="from-teal-500 to-green-500"
          />
          <StatCard
            title="Read Time (avg)"
            value={`${stats.posts.averageReadTime} min`}
            change="-0.5"
            trend="down"
            icon={Clock}
            color="from-violet-500 to-purple-500"
          />
        </motion.div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Daily Views Chart */}
          <ChartCard title="Daily Views">
            <BarChart data={dailyViews} />
          </ChartCard>

          {/* Category Distribution */}
          <ChartCard title="Posts by Category">
            <PieChartSim data={categoryData} />
          </ChartCard>
        </div>

        {/* Top Posts Table */}
        <div className="mb-8">
          <TopPostsTable posts={posts} />
        </div>

        {/* Additional Insights */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Top Categories */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
              Top Categories
            </h3>
            <div className="space-y-3">
              {topCategories.map((cat, index) => (
                <div key={cat.label} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#94A3B8]">{index + 1}.</span>
                    <span className="text-sm font-medium">{cat.label}</span>
                  </div>
                  <Badge variant="outline" size="sm">{cat.value} posts</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Peak Hours */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
              Peak Reading Hours
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Morning (6-12)</span>
                <span className="text-sm font-medium">2,450 views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Afternoon (12-18)</span>
                <span className="text-sm font-medium">3,890 views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Evening (18-24)</span>
                <span className="text-sm font-medium">4,120 views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Night (0-6)</span>
                <span className="text-sm font-medium">890 views</span>
              </div>
            </div>
          </Card>

          {/* Geographic Distribution */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
              Top Countries
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">🇳🇬 Nigeria</span>
                <span className="text-sm font-medium">12.5k views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">🇰🇪 Kenya</span>
                <span className="text-sm font-medium">8.2k views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">🇿🇦 South Africa</span>
                <span className="text-sm font-medium">7.8k views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">🇬🇭 Ghana</span>
                <span className="text-sm font-medium">5.4k views</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">🇪🇬 Egypt</span>
                <span className="text-sm font-medium">4.1k views</span>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </motion.div>
  );
}
