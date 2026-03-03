// src/data/authors.js

export const authors = [
  {
    id: "john-okafor",
    name: "Dr. John Okafor",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    role: "Senior Backend Architect",
    bio: "Senior Backend Architect with 12+ years of experience. Author of 'Scalable Node.js Applications'. Speaker at international tech conferences including AWS re:Invent and NodeConf.",
    credentials: "PhD Computer Science, AWS Solutions Architect Professional",
    expertise: ["Node.js", "System Design", "Cloud Architecture", "Databases"],
    articles: 47,
    followers: "12.5k",
    joined: "January 2022",
    location: "Lagos, Nigeria",
    social: {
      twitter: "https://twitter.com/johnokafor",
      linkedin: "https://linkedin.com/in/johnokafor",
      github: "https://github.com/johnokafor",
      website: "https://johnokafor.dev"
    },
    featured: true
  },
  {
    id: "amara-okafor",
    name: "Dr. Amara Okafor",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    role: "Founder & Editor-in-Chief",
    bio: "Former Google Engineer with a PhD in Computer Science. Passionate about bridging the tech gap in Africa and fostering the next generation of African tech leaders.",
    credentials: "PhD Computer Science (MIT), Former Google AI Researcher",
    expertise: ["AI", "Machine Learning", "Tech Education", "Leadership"],
    articles: 23,
    followers: "15.2k",
    joined: "January 2022",
    location: "Nairobi, Kenya",
    social: {
      twitter: "https://twitter.com/amaraokafor",
      linkedin: "https://linkedin.com/in/amaraokafor",
      github: "https://github.com/amaraokafor"
    },
    featured: true
  },
  {
    id: "kwame-asante",
    name: "Kwame Asante",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    role: "Senior Technical Writer",
    bio: "Full-stack developer and tech educator. Author of 'Modern JavaScript Patterns' and regular speaker at tech conferences across Africa. Passionate about making complex topics accessible.",
    credentials: "Full Stack Developer, Auth0 Ambassador",
    expertise: ["React", "JavaScript", "Technical Writing", "Frontend"],
    articles: 34,
    followers: "10.2k",
    joined: "March 2022",
    location: "Accra, Ghana",
    social: {
      twitter: "https://twitter.com/kwameasante",
      linkedin: "https://linkedin.com/in/kwameasante",
      github: "https://github.com/kwameasante"
    },
    featured: true
  },
  {
    id: "amina-yusuf",
    name: "Amina Yusuf",
    avatar: "https://images.unsplash.com/photo-1494790108777-466d68a4c9b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    role: "AI & Machine Learning Editor",
    bio: "AI researcher specializing in NLP for African languages. PhD candidate at Stellenbosch University working on low-resource language models for Swahili and Hausa.",
    credentials: "MSc Machine Learning (Stellenbosch), Google PhD Fellow",
    expertise: ["NLP", "Machine Learning", "Python", "Research"],
    articles: 18,
    followers: "8.5k",
    joined: "June 2022",
    location: "Cape Town, South Africa",
    social: {
      twitter: "https://twitter.com/aminayusuf",
      linkedin: "https://linkedin.com/in/aminayusuf",
      github: "https://github.com/aminayusuf"
    },
    featured: true
  },
  {
    id: "zainab-mohammed",
    name: "Zainab Mohammed",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    role: "UI/UX Specialist",
    bio: "UI/UX specialist and CSS enthusiast. Creates beautiful, responsive interfaces with a focus on accessibility and user-centered design.",
    credentials: "UI/UX Designer, Frontend Developer",
    expertise: ["UI Design", "UX Research", "CSS", "Figma", "Accessibility"],
    articles: 18,
    followers: "5.3k",
    joined: "August 2022",
    location: "Kigali, Rwanda",
    social: {
      twitter: "https://twitter.com/zainabmohammed",
      linkedin: "https://linkedin.com/in/zainabmohammed",
      github: "https://github.com/zainabmohammed",
      website: "https://zainab.design"
    },
    featured: false
  },
  {
    id: "mike-johnson",
    name: "Mike Johnson",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    role: "DevOps Engineer",
    bio: "Cloud infrastructure specialist helping companies build scalable, resilient systems. Passionate about CI/CD, containerization, and infrastructure as code.",
    credentials: "AWS Certified DevOps Engineer, Kubernetes Administrator",
    expertise: ["DevOps", "AWS", "Kubernetes", "CI/CD", "Terraform"],
    articles: 21,
    followers: "4.8k",
    joined: "September 2022",
    location: "Lagos, Nigeria",
    social: {
      twitter: "https://twitter.com/mikejohnson",
      linkedin: "https://linkedin.com/in/mikejohnson",
      github: "https://github.com/mikejohnson"
    },
    featured: false
  }
];

// Helper functions
export function getAuthorById(id) {
  return authors.find(author => author.id === id);
}

export function getAuthorByName(name) {
  return authors.find(author => author.name === name);
}

export function getFeaturedAuthors(limit = 4) {
  return authors.filter(author => author.featured).slice(0, limit);
}

export function getAuthorsByExpertise(expertise) {
  return authors.filter(author => author.expertise.includes(expertise));
}

export function getTopAuthors(limit = 3) {
  return [...authors]
    .sort((a, b) => parseInt(b.followers) - parseInt(a.followers))
    .slice(0, limit);
}

export function getAuthorsByLocation(location) {
  return authors.filter(author => 
    author.location.toLowerCase().includes(location.toLowerCase())
  );
}

export function searchAuthors(query) {
  const lowercaseQuery = query.toLowerCase();
  return authors.filter(author =>
    author.name.toLowerCase().includes(lowercaseQuery) ||
    author.bio.toLowerCase().includes(lowercaseQuery) ||
    author.expertise.some(exp => exp.toLowerCase().includes(lowercaseQuery))
  );
}

// Get author stats for dashboard
export function getAuthorStats() {
  return {
    totalAuthors: authors.length,
    featuredAuthors: authors.filter(a => a.featured).length,
    totalArticles: authors.reduce((sum, author) => sum + author.articles, 0),
    totalFollowers: authors.reduce((sum, author) => {
      const followers = parseInt(author.followers.replace('k', '')) * 1000;
      return sum + followers;
    }, 0)
  };
}

// Get articles by author (to be used with posts data)
export function getAuthorArticles(authorName, posts) {
  return posts.filter(post => post.author.name === authorName);
}

// Format follower count for display
export function formatFollowers(count) {
  if (typeof count === 'string') return count;
  if (count >= 1000) {
    return (count / 1000).toFixed(1) + 'k';
  }
  return count.toString();
}
