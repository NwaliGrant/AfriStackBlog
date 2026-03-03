// src/data/index.js

// Import all data and functions
import { posts, getPostBySlug, getRelatedPosts, getFeaturedPosts, getLatestPosts, getPostsByCategory, searchPosts } from './posts';
import { categories, categoryNames, popularCategories, getCategoryByName, getCategoryById, getPopularCategories, getCategoriesForFilter, categoryColors, categoryIcons, getCategoryStats, getTotalArticlesCount, getMostPopularCategory } from './categories';
import { authors, getAuthorById, getAuthorByName, getFeaturedAuthors, getAuthorsByExpertise, getTopAuthors, getAuthorsByLocation, searchAuthors, getAuthorStats, getAuthorArticles, formatFollowers } from './authors';
import { comments, getCommentsByPost, getCommentById, getRecentComments, getTopComments, addComment, addReply, likeComment, getCommentStats, formatCommentDate } from './comments';

// Re-export everything
export * from './posts';
export * from './categories';
export * from './authors';
export * from './comments';

// Export individual functions for direct import
export {
  // Posts
  posts,
  getPostBySlug,
  getRelatedPosts,
  getFeaturedPosts,
  getLatestPosts,
  getPostsByCategory,
  searchPosts,
  
  // Categories
  categories,
  categoryNames,
  popularCategories,
  getCategoryByName,
  getCategoryById,
  getPopularCategories,
  getCategoriesForFilter,
  categoryColors,
  categoryIcons,
  getCategoryStats,
  getTotalArticlesCount,
  getMostPopularCategory,
  
  // Authors
  authors,
  getAuthorById,
  getAuthorByName,
  getFeaturedAuthors,
  getAuthorsByExpertise,
  getTopAuthors,
  getAuthorsByLocation,
  searchAuthors,
  getAuthorStats,
  getAuthorArticles,
  formatFollowers,
  
  // Comments
  comments,
  getCommentsByPost,
  getCommentById,
  getRecentComments,
  getTopComments,
  addComment,
  addReply,
  likeComment,
  getCommentStats,
  formatCommentDate
};

// Site statistics function
export function getSiteStats() {
  const totalComments = comments.length;
  const totalReplies = comments.reduce((sum, c) => sum + c.replies.length, 0);
  const totalEngagement = totalComments + totalReplies;
  
  // Calculate category distribution
  const categoryDistribution = {};
  posts.forEach(post => {
    categoryDistribution[post.category] = (categoryDistribution[post.category] || 0) + 1;
  });
  
  // Calculate author activity
  const authorActivity = {};
  posts.forEach(post => {
    authorActivity[post.author.name] = (authorActivity[post.author.name] || 0) + 1;
  });
  
  return {
    posts: {
      total: posts.length,
      totalLikes: posts.reduce((sum, p) => sum + p.likes, 0),
      totalBookmarks: posts.reduce((sum, p) => sum + p.bookmarks, 0),
      totalViews: posts.reduce((sum, p) => {
        const views = p.views.replace('k', '');
        return sum + (parseFloat(views) * 1000);
      }, 0),
      averageLikes: Math.round(posts.reduce((sum, p) => sum + p.likes, 0) / posts.length) || 0,
      averageReadTime: Math.round(posts.reduce((sum, p) => sum + parseInt(p.readTime), 0) / posts.length) || 0
    },
    comments: {
      total: totalComments,
      totalReplies,
      totalEngagement,
      averageLikes: Math.round(comments.reduce((sum, c) => sum + c.likes, 0) / comments.length) || 0
    },
    categories: {
      total: categories.length,
      distribution: categoryDistribution,
      mostPopular: Object.entries(categoryDistribution)
        .sort((a, b) => b[1] - a[1])[0]?.[0] || null
    },
    authors: {
      total: authors.length,
      totalArticles: authors.reduce((sum, a) => sum + a.articles, 0),
      mostActive: Object.entries(authorActivity)
        .sort((a, b) => b[1] - a[1])[0]?.[0] || null,
      featuredCount: authors.filter(a => a.featured).length
    }
  };
}

// Combined data object
export const afristackData = {
  // Raw data
  posts,
  categories,
  authors,
  comments,
  
  // Helper functions
  getPostBySlug,
  getRelatedPosts,
  getFeaturedPosts,
  getLatestPosts,
  getPostsByCategory,
  searchPosts,
  
  getCategoryByName,
  getCategoryById,
  getPopularCategories,
  getCategoriesForFilter,
  categoryColors,
  categoryIcons,
  getCategoryStats,
  getTotalArticlesCount,
  getMostPopularCategory,
  
  getAuthorById,
  getAuthorByName,
  getFeaturedAuthors,
  getAuthorsByExpertise,
  getTopAuthors,
  getAuthorsByLocation,
  searchAuthors,
  getAuthorStats,
  getAuthorArticles,
  formatFollowers,
  
  getCommentsByPost,
  getCommentById,
  getRecentComments,
  getTopComments,
  addComment,
  addReply,
  likeComment,
  getCommentStats,
  formatCommentDate,
  
  // Site stats
  getSiteStats,
  
  // Category names array (commonly used)
  categoryNames,
  popularCategories,
  
  // Combined helpers
  getCompletePost: (slug) => {
    const post = posts.find(p => p.slug === slug);
    if (!post) return null;
    
    const author = authors.find(a => a.name === post.author.name);
    const postComments = comments.filter(c => c.postSlug === slug);
    
    return {
      ...post,
      authorDetails: author,
      comments: postComments,
      commentsCount: postComments.length
    };
  },
  
  getPostsWithAuthors: () => {
    return posts.map(post => ({
      ...post,
      authorDetails: authors.find(a => a.name === post.author.name)
    }));
  },
  
  getAuthorWithPosts: (authorId) => {
    const author = authors.find(a => a.id === authorId);
    if (!author) return null;
    
    const authorPosts = posts.filter(p => p.author.name === author.name);
    
    return {
      ...author,
      posts: authorPosts,
      totalPosts: authorPosts.length
    };
  },
  
  getCategoryWithPosts: (categoryName) => {
    const category = categories.find(c => c.name === categoryName);
    if (!category) return null;
    
    const categoryPosts = posts.filter(p => p.category === categoryName);
    
    return {
      ...category,
      posts: categoryPosts,
      postCount: categoryPosts.length
    };
  },
  
  getRecentActivity: (limit = 10) => {
    const postActivities = posts.map(post => ({
      type: 'post',
      title: post.title,
      slug: post.slug,
      date: post.date,
      author: post.author.name,
      url: `/blog/${post.slug}`
    }));
    
    const commentActivities = comments.map(comment => ({
      type: 'comment',
      content: comment.content.substring(0, 60) + '...',
      postSlug: comment.postSlug,
      date: comment.date,
      author: comment.author.name,
      url: `/blog/${comment.postSlug}#comment-${comment.id}`
    }));
    
    return [...postActivities, ...commentActivities]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  }
};

// Initialize data helper
export const initializeData = () => {
  console.log('📊 AfriStack Data Loaded:');
  console.log(`📝 Posts: ${posts.length}`);
  console.log(`📚 Categories: ${categories.length}`);
  console.log(`👥 Authors: ${authors.length}`);
  console.log(`💬 Comments: ${comments.length}`);
  console.log(`💬 Total Replies: ${comments.reduce((sum, c) => sum + c.replies.length, 0)}`);
  console.log('✅ Data ready for use!');
  
  return afristackData;
};

// Default export with all data and functions
export default {
  posts,
  categories,
  authors,
  comments,
  getPostBySlug,
  getRelatedPosts,
  getFeaturedPosts,
  getLatestPosts,
  getPostsByCategory,
  searchPosts,
  getCategoryByName,
  getCategoryById,
  getPopularCategories,
  getCategoriesForFilter,
  categoryColors,
  categoryIcons,
  getCategoryStats,
  getTotalArticlesCount,
  getMostPopularCategory,
  getAuthorById,
  getAuthorByName,
  getFeaturedAuthors,
  getAuthorsByExpertise,
  getTopAuthors,
  getAuthorsByLocation,
  searchAuthors,
  getAuthorStats,
  getAuthorArticles,
  formatFollowers,
  getCommentsByPost,
  getCommentById,
  getRecentComments,
  getTopComments,
  addComment,
  addReply,
  likeComment,
  getCommentStats,
  formatCommentDate,
  getSiteStats,
  afristackData,
  initializeData
};
