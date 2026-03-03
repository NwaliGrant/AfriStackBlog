// src/data/categories.js

export const categories = [
  { 
    id: "react", 
    name: "React", 
    count: 24, 
    color: "#61DAFB",
    description: "Learn about React, hooks, state management, and modern frontend development.",
    icon: "⚛️"
  },
  { 
    id: "ai", 
    name: "AI", 
    count: 18, 
    color: "#22C55E",
    description: "Explore artificial intelligence, machine learning, and their applications in Africa.",
    icon: "🤖"
  },
  { 
    id: "backend", 
    name: "Backend", 
    count: 32, 
    color: "#0E7490",
    description: "Server-side development, APIs, databases, and system architecture.",
    icon: "⚙️"
  },
  { 
    id: "frontend", 
    name: "Frontend", 
    count: 27, 
    color: "#F59E0B",
    description: "Modern frontend frameworks, UI/UX, and browser technologies.",
    icon: "🎨"
  },
  { 
    id: "mobile", 
    name: "Mobile", 
    count: 15, 
    color: "#8B5CF6",
    description: "iOS, Android, cross-platform development with React Native and Flutter.",
    icon: "📱"
  },
  { 
    id: "devops", 
    name: "DevOps", 
    count: 21, 
    color: "#EC4899",
    description: "CI/CD, cloud computing, containerization, and infrastructure as code.",
    icon: "🚀"
  },
  { 
    id: "python", 
    name: "Python", 
    count: 19, 
    color: "#3776AB",
    description: "Python programming for web development, data science, and automation.",
    icon: "🐍"
  },
  { 
    id: "css", 
    name: "CSS", 
    count: 13, 
    color: "#1572B6",
    description: "Styling, animations, responsive design, and CSS frameworks.",
    icon: "🎯"
  },
  { 
    id: "api", 
    name: "API", 
    count: 16, 
    color: "#0E7490",
    description: "API design, REST, GraphQL, and integration patterns.",
    icon: "🔌"
  },
  { 
    id: "security", 
    name: "Security", 
    count: 11, 
    color: "#DC2626",
    description: "Application security, authentication, encryption, and best practices.",
    icon: "🔒"
  },
  { 
    id: "cloud", 
    name: "Cloud", 
    count: 14, 
    color: "#2563EB",
    description: "AWS, Azure, Google Cloud, and cloud-native architectures.",
    icon: "☁️"
  },
  { 
    id: "database", 
    name: "Database", 
    count: 22, 
    color: "#7C3AED",
    description: "SQL, NoSQL, data modeling, and database optimization.",
    icon: "🗄️"
  }
];

// Simple array of category names (for filters, badges, etc.)
export const categoryNames = [
  "All", "React", "AI", "Backend", "Frontend", "Mobile", 
  "DevOps", "Python", "CSS", "API", "Security", "Cloud", "Database"
];

// Popular categories for homepage
export const popularCategories = [
  "React", "AI", "Backend", "Frontend", "Mobile", "DevOps"
];

// Helper functions
export function getCategoryByName(name) {
  return categories.find(cat => cat.name === name);
}

export function getCategoryById(id) {
  return categories.find(cat => cat.id === id);
}

export function getPopularCategories(limit = 6) {
  return [...categories]
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getCategoriesForFilter() {
  return ["All", ...categories.map(cat => cat.name)];
}

// Category colors mapping for consistent use across components
export const categoryColors = {
  "React": "#61DAFB",
  "AI": "#22C55E",
  "Backend": "#0E7490",
  "Frontend": "#F59E0B",
  "Mobile": "#8B5CF6",
  "DevOps": "#EC4899",
  "Python": "#3776AB",
  "CSS": "#1572B6",
  "API": "#0E7490",
  "Security": "#DC2626",
  "Cloud": "#2563EB",
  "Database": "#7C3AED"
};

// Category icons mapping
export const categoryIcons = {
  "React": "⚛️",
  "AI": "🤖",
  "Backend": "⚙️",
  "Frontend": "🎨",
  "Mobile": "📱",
  "DevOps": "🚀",
  "Python": "🐍",
  "CSS": "🎯",
  "API": "🔌",
  "Security": "🔒",
  "Cloud": "☁️",
  "Database": "🗄️"
};

// Get category stats (for dashboard or category pages)
export function getCategoryStats() {
  return categories.map(cat => ({
    name: cat.name,
    count: cat.count,
    color: cat.color,
    icon: cat.icon
  }));
}

// Get total articles count
export function getTotalArticlesCount() {
  return categories.reduce((total, cat) => total + cat.count, 0);
}

// Get most popular category
export function getMostPopularCategory() {
  return [...categories].sort((a, b) => b.count - a.count)[0];
}
