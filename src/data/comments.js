// src/data/comments.js

export const comments = [
  {
    id: 1,
    postSlug: "building-scalable-apis",
    author: {
      name: "Emeka Okafor",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "Senior Developer",
      badge: "Top Contributor"
    },
    content: "This is exactly what I've been looking for! The explanation about scalability patterns really helped me understand how to structure my Node.js APIs. Thanks for sharing!",
    date: "2026-02-27T10:30:00Z",
    likes: 24,
    replies: [
      {
        id: 2,
        author: {
          name: "Amina Yusuf",
          avatar: "https://images.unsplash.com/photo-1494790108777-466d68a4c9b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          role: "Backend Engineer"
        },
        content: "Great point! I'd also add that using message queues like RabbitMQ can help with decoupling services.",
        date: "2026-02-27T11:15:00Z",
        likes: 8
      }
    ]
  },
  {
    id: 3,
    postSlug: "building-scalable-apis",
    author: {
      name: "Kwame Asante",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "Tech Lead",
      badge: "Expert"
    },
    content: "Have you considered writing about deployment strategies? Would love to see how you handle CI/CD for these APIs in a follow-up article.",
    date: "2026-02-26T15:45:00Z",
    likes: 12,
    replies: []
  },
  {
    id: 4,
    postSlug: "future-of-ai-africa",
    author: {
      name: "Chioma Nwosu",
      avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "AI Researcher",
      badge: "ML Specialist"
    },
    content: "The potential for AI in African agriculture is enormous. I've been working on a project using computer vision to detect cassava diseases, and the results are promising. Would love to connect with others in this space!",
    date: "2026-02-25T09:20:00Z",
    likes: 31,
    replies: [
      {
        id: 5,
        author: {
          name: "Dr. Amara Okafor",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          role: "Founder & Editor-in-Chief"
        },
        content: "That sounds fascinating, Chioma! Would you be interested in writing a guest post about your work? I think our readers would love to learn more.",
        date: "2026-02-25T14:30:00Z",
        likes: 15
      },
      {
        id: 6,
        author: {
          name: "Chioma Nwosu",
          avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          role: "AI Researcher"
        },
        content: "Absolutely, Dr. Okafor! I'd be honored. I'll put together a draft and send it over next week.",
        date: "2026-02-25T16:45:00Z",
        likes: 7
      }
    ]
  },
  {
    id: 7,
    postSlug: "react-19-features",
    author: {
      name: "Tunde Bakare",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "Frontend Developer",
      badge: "React Enthusiast"
    },
    content: "The new 'use' hook is a game-changer! I've been testing it with Suspense and it makes data fetching so much cleaner. No more useEffect chains!",
    date: "2026-02-24T08:15:00Z",
    likes: 42,
    replies: [
      {
        id: 8,
        author: {
          name: "Kwame Asante",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          role: "Senior Technical Writer"
        },
        content: "Glad you're enjoying it, Tunde! I'm planning a deep dive on the 'use' hook with practical examples soon. Stay tuned!",
        date: "2026-02-24T10:30:00Z",
        likes: 18
      }
    ]
  },
  {
    id: 9,
    postSlug: "tailwind-css-guide",
    author: {
      name: "Grace Mwangi",
      avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "UI Designer",
      badge: "Design Advocate"
    },
    content: "Tailwind has completely changed my workflow. The responsive modifiers are so intuitive. One tip: use @apply in your CSS files for repeated combinations to keep your JSX clean!",
    date: "2026-02-22T13:40:00Z",
    likes: 27,
    replies: []
  },
  {
    id: 10,
    postSlug: "python-data-science",
    author: {
      name: "Oluwaseun Adebayo",
      avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "Data Scientist",
      badge: "Kaggle Expert"
    },
    content: "Great introduction! For beginners, I'd also recommend checking out Jupyter Notebooks for interactive development. They're perfect for data exploration and visualization.",
    date: "2026-02-19T11:20:00Z",
    likes: 19,
    replies: [
      {
        id: 11,
        author: {
          name: "Dr. John Okafor",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
          role: "Senior Backend Architect"
        },
        content: "Excellent suggestion, Oluwaseun! I'll add a section about Jupyter in the next update.",
        date: "2026-02-19T15:10:00Z",
        likes: 9
      }
    ]
  }
];

// Helper functions
export function getCommentsByPost(postSlug) {
  return comments.filter(comment => comment.postSlug === postSlug);
}

export function getCommentById(commentId) {
  return comments.find(comment => comment.id === commentId);
}

export function getRecentComments(limit = 5) {
  return [...comments]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
}

export function getTopComments(limit = 5) {
  return [...comments]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, limit);
}

export function addComment(newComment) {
  // This would be used with state management
  // For now, it's a placeholder for future API integration
  const comment = {
    id: comments.length + 1,
    ...newComment,
    date: new Date().toISOString(),
    likes: 0,
    replies: []
  };
  comments.push(comment);
  return comment;
}

export function addReply(commentId, replyData) {
  const comment = comments.find(c => c.id === commentId);
  if (comment) {
    const reply = {
      id: Math.max(...comments.flatMap(c => c.replies.map(r => r.id)), 0) + 1,
      ...replyData,
      date: new Date().toISOString(),
      likes: 0
    };
    comment.replies.push(reply);
    return reply;
  }
  return null;
}

export function likeComment(commentId, isReply = false, replyId = null) {
  if (!isReply) {
    const comment = comments.find(c => c.id === commentId);
    if (comment) {
      comment.likes += 1;
      return comment.likes;
    }
  } else {
    for (const comment of comments) {
      const reply = comment.replies.find(r => r.id === replyId);
      if (reply) {
        reply.likes += 1;
        return reply.likes;
      }
    }
  }
  return null;
}

export function getCommentStats() {
  const totalComments = comments.length;
  const totalReplies = comments.reduce((sum, c) => sum + c.replies.length, 0);
  const totalEngagement = totalComments + totalReplies;
  const averageLikes = comments.reduce((sum, c) => sum + c.likes, 0) / totalComments;

  return {
    totalComments,
    totalReplies,
    totalEngagement,
    averageLikes: Math.round(averageLikes * 10) / 10,
    mostActivePost: getMostActivePost()
  };
}

function getMostActivePost() {
  const postActivity = {};
  comments.forEach(comment => {
    if (!postActivity[comment.postSlug]) {
      postActivity[comment.postSlug] = 1 + comment.replies.length;
    } else {
      postActivity[comment.postSlug] += 1 + comment.replies.length;
    }
  });
  
  let mostActive = null;
  let maxActivity = 0;
  
  for (const [postSlug, activity] of Object.entries(postActivity)) {
    if (activity > maxActivity) {
      maxActivity = activity;
      mostActive = postSlug;
    }
  }
  
  return { postSlug: mostActive, activity: maxActivity };
}

// Format date for display
export function formatCommentDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    if (diffHours === 0) {
      const diffMinutes = Math.ceil(diffTime / (1000 * 60));
      return `${diffMinutes} minutes ago`;
    }
    return `${diffHours} hours ago`;
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  }
}
