// src/data/posts.js

export const posts = [
  {
    slug: "building-scalable-apis",
    title: "Building Scalable APIs with Node.js: A Comprehensive Guide for Production-Ready Applications",
    excerpt: "Learn how to design and build production-ready APIs that can handle millions of requests with proper architecture patterns.",
    content: `
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <p class="lead">Building scalable APIs is crucial for modern web applications. In this comprehensive guide, we'll explore the best practices and patterns for creating APIs that can handle millions of requests while maintaining performance and reliability.</p>
        
        <h2>Why Scalability Matters in Modern Applications</h2>
        <p>As your application grows, so does the demand on your API. Without proper planning, you might face performance issues, downtime, and poor user experience. Scalability ensures your API can handle increased load without compromising performance. In today's digital landscape, users expect instant responses, and even milliseconds of delay can result in lost revenue and user frustration.</p>
        
        <blockquote>
          <p>"The best API is one that users don't even notice. It just works, every time, no matter how many requests come in."</p>
          <cite>— Martin Fowler, Software Architect</cite>
        </blockquote>
        
        <h2>Key Principles of Scalable API Design</h2>
        <p>There are several key principles to keep in mind when building scalable APIs:</p>
        
        <h3>1. Stateless Design</h3>
        <p>Each request should contain all the information needed to process it. This allows any server to handle any request, enabling horizontal scaling. Store session data in distributed caches like Redis rather than in-memory on individual servers.</p>
        
        <h3>2. Implement Robust Caching Strategies</h3>
        <p>Caching reduces database load and improves response times. Implement multiple layers of caching:</p>
        <ul>
          <li><strong>HTTP caching</strong> with ETags and Cache-Control headers</li>
          <li><strong>Database query caching</strong> for frequent queries</li>
          <li><strong>Application-level caching</strong> with Redis or Memcached</li>
          <li><strong>CDN caching</strong> for static assets and responses</li>
        </ul>
        
        <h3>3. Database Optimization</h3>
        <p>Your database is often the bottleneck. Optimize with:</p>
        <ul>
          <li><strong>Proper indexing</strong> for frequent queries</li>
          <li><strong>Query optimization</strong> and analysis</li>
          <li><strong>Connection pooling</strong> to manage database connections</li>
          <li><strong>Read replicas</strong> for read-heavy workloads</li>
          <li><strong>Database sharding</strong> for horizontal partitioning</li>
        </ul>
        
        <h3>4. Load Balancing and Horizontal Scaling</h3>
        <p>Distribute traffic across multiple servers using load balancers. This not only improves performance but also provides redundancy and fault tolerance. Tools like Nginx, HAProxy, and cloud load balancers can help.</p>
        
        <h2>Implementation with Node.js</h2>
        <p>Node.js is an excellent choice for building scalable APIs due to its non-blocking I/O model. Here's how to implement these principles:</p>
        
        <pre><code class="language-javascript">
const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const Redis = require('ioredis');
const cluster = require('cluster');
const os = require('os');

const app = express();

// Security middleware
app.use(helmet());

// Compression
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api', limiter);

// Redis caching
const redis = new Redis({
  host: 'localhost',
  port: 6379,
});

// Cache middleware
const cacheMiddleware = async (req, res, next) => {
  const key = req.originalUrl;
  const cachedData = await redis.get(key);
  
  if (cachedData) {
    return res.json(JSON.parse(cachedData));
  }
  
  res.originalJson = res.json;
  res.json = async (data) => {
    await redis.setex(key, 300, JSON.stringify(data));
    res.originalJson(data);
  };
  
  next();
};

app.use('/api/posts', cacheMiddleware);

// Use clustering for multi-core
const numCPUs = os.cpus().length;

if (cluster.isMaster) {
  console.log(\`Master \${process.pid} is running\`);
  
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  
  cluster.on('exit', (worker, code, signal) => {
    console.log(\`Worker \${worker.process.pid} died\`);
    cluster.fork();
  });
} else {
  app.listen(3000, () => {
    console.log(\`Worker \${process.pid} started\`);
  });
}
        </code></pre>
        
        <h2>Monitoring and Observability</h2>
        <p>Building a scalable API isn't enough; you need to monitor it. Implement comprehensive logging, metrics, and tracing:</p>
        <ul>
          <li><strong>Structured logging</strong> with Winston or Pino</li>
          <li><strong>Metrics collection</strong> with Prometheus</li>
          <li><strong>Distributed tracing</strong> with Jaeger or Zipkin</li>
          <li><strong>Health checks and readiness probes</strong></li>
        </ul>
        
        <h2>Conclusion</h2>
        <p>Building scalable APIs requires careful planning and implementation. By following these principles and using the right tools, you can create APIs that grow with your application. Remember that scalability is not a one-time effort but an ongoing process of monitoring, testing, and optimization.</p>
      </div>
    `,
    category: "Backend",
    author: {
      name: "Dr. John Okafor",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Senior Backend Architect with 12+ years of experience. Author of 'Scalable Node.js Applications'. Speaker at international tech conferences.",
      credentials: "PhD Computer Science, AWS Solutions Architect",
      articles: 47,
      followers: "12.5k"
    },
    date: "February 27, 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["Node.js", "API Design", "Backend Architecture", "Scalability", "Performance"],
    likes: 1234,
    bookmarks: 567,
    views: "8.2k",
    comments: 23
  },
  {
    slug: "future-of-ai-africa",
    title: "The Future of AI in Africa: How Machine Learning is Transforming the Continent",
    excerpt: "How artificial intelligence is shaping the tech landscape across the African continent, from healthcare to agriculture.",
    content: `
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <p>Artificial Intelligence is transforming industries worldwide, and Africa is no exception. From healthcare to agriculture, AI solutions are addressing unique challenges across the continent.</p>
        
        <h2>Current Landscape</h2>
        <p>African tech hubs in Lagos, Nairobi, Cape Town, and Accra are seeing a surge in AI startups. These companies are developing solutions tailored to local needs, from mobile money fraud detection to crop disease identification.</p>
        
        <h2>Key Applications</h2>
        <ul>
          <li><strong>Healthcare:</strong> AI-powered diagnostic tools for remote areas with limited access to doctors</li>
          <li><strong>Agriculture:</strong> Crop yield prediction, pest detection, and weather pattern analysis</li>
          <li><strong>Fintech:</strong> Fraud detection, credit scoring for the unbanked, and mobile money optimization</li>
          <li><strong>Education:</strong> Personalized learning platforms adapting to local languages and contexts</li>
        </ul>
        
        <h2>Challenges and Opportunities</h2>
        <p>While infrastructure and data availability remain challenges, the opportunities are immense. With a young, tech-savvy population and increasing mobile penetration, Africa is poised to leapfrog traditional development paths through AI innovation.</p>
      </div>
    `,
    category: "AI",
    author: {
      name: "Dr. Amara Okafor",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "AI Researcher specializing in NLP for African languages. PhD in Computer Science from University of Cape Town.",
      credentials: "PhD Computer Science",
      articles: 23,
      followers: "8.5k"
    },
    date: "February 25, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["AI", "Africa", "Machine Learning", "Innovation", "Tech"],
    likes: 892,
    bookmarks: 234,
    views: "5.1k",
    comments: 15
  },
  {
    slug: "react-19-features",
    title: "React 19 Features You Need to Know: A Deep Dive into the Latest Updates",
    excerpt: "Explore the latest features in React 19 including Server Components, Actions, and the new 'use' hook.",
    content: `
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <p>React 19 brings exciting new features that will change how we build user interfaces. Let's explore the most important updates and how they can improve your development workflow.</p>
        
        <h2>New Features</h2>
        <ul>
          <li><strong>Server Components:</strong> Render React components on the server for improved performance and SEO</li>
          <li><strong>Actions:</strong> Simplify form handling and data mutations with built-in support</li>
          <li><strong>use hook:</strong> New hook for handling async operations directly in components</li>
          <li><strong>Document Metadata:</strong> Built-in support for managing title, meta tags, and other head elements</li>
        </ul>
        
        <h2>Performance Improvements</h2>
        <p>React 19 includes significant performance optimizations, making your apps faster and more responsive with reduced bundle sizes and improved rendering.</p>
      </div>
    `,
    category: "React",
    author: {
      name: "Kwame Asante",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Frontend specialist and React contributor. Author of 'Modern React Patterns'.",
      credentials: "Senior Frontend Engineer",
      articles: 34,
      followers: "10.2k"
    },
    date: "February 23, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "JavaScript", "Frontend", "Web Development"],
    likes: 2156,
    bookmarks: 789,
    views: "12.4k",
    comments: 42
  },
  {
    slug: "tailwind-css-guide",
    title: "Getting Started with Tailwind CSS: A Comprehensive Guide for Beginners",
    excerpt: "Learn how to style your applications efficiently with Tailwind CSS, from installation to advanced techniques.",
    content: `
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <p>Tailwind CSS has revolutionized how developers style their applications. This guide will help you get started and master the utility-first approach.</p>
        
        <h2>Why Tailwind?</h2>
        <p>Unlike traditional CSS frameworks, Tailwind provides low-level utility classes that let you build custom designs without leaving your HTML.</p>
        
        <h2>Key Concepts</h2>
        <ul>
          <li><strong>Utility-First:</strong> Build components by combining small, single-purpose classes</li>
          <li><strong>Responsive Design:</strong> Built-in responsive modifiers for different screen sizes</li>
          <li><strong>Dark Mode:</strong> Easy dark mode implementation with the 'dark:' variant</li>
          <li><strong>Customization:</strong> Extend and customize Tailwind to match your design system</li>
        </ul>
      </div>
    `,
    category: "CSS",
    author: {
      name: "Zainab Mohammed",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "UI/UX specialist and CSS enthusiast. Creates beautiful, responsive interfaces.",
      credentials: "Frontend Developer",
      articles: 18,
      followers: "5.3k"
    },
    date: "February 20, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["CSS", "Tailwind", "Styling", "Frontend"],
    likes: 567,
    bookmarks: 123,
    views: "3.8k",
    comments: 8
  },
  {
    slug: "python-data-science",
    title: "Python for Data Science: Essential Libraries and Techniques",
    excerpt: "Learn how to use Python for data analysis, visualization, and machine learning with popular libraries.",
    content: `
      <div class="prose prose-lg dark:prose-invert max-w-none">
        <p>Python has become the go-to language for data science. This guide covers the essential libraries and techniques you need to know.</p>
        
        <h2>Essential Libraries</h2>
        <ul>
          <li><strong>NumPy:</strong> Numerical computing with powerful array objects</li>
          <li><strong>Pandas:</strong> Data manipulation and analysis tools</li>
          <li><strong>Matplotlib:</strong> Comprehensive visualization library</li>
          <li><strong>Scikit-learn:</strong> Machine learning algorithms and tools</li>
        </ul>
        
        <h2>Getting Started</h2>
        <p>Learn how to install these libraries and start analyzing data with practical examples.</p>
      </div>
    `,
    category: "Python",
    author: {
      name: "Dr. John Okafor",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      bio: "Data scientist and educator passionate about making data accessible.",
      credentials: "PhD Computer Science",
      articles: 47,
      followers: "12.5k"
    },
    date: "February 18, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1526379095098-400b3c8b3ee9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "Data Science", "Machine Learning", "Analysis"],
    likes: 1432,
    bookmarks: 456,
    views: "7.2k",
    comments: 27
  }
];

// Helper functions
export function getPostBySlug(slug) {
  return posts.find(post => post.slug === slug);
}

export function getRelatedPosts(currentPost, limit = 3) {
  if (!currentPost) return [];
  return posts
    .filter(post => post.category === currentPost.category && post.slug !== currentPost.slug)
    .slice(0, limit);
}

export function getFeaturedPosts(limit = 2) {
  return posts.slice(0, limit);
}

export function getLatestPosts(limit = 4) {
  return [...posts].slice(0, limit);
}

export function getPostsByCategory(category) {
  if (category === "All") return posts;
  return posts.filter(post => post.category === category);
}

export function searchPosts(query) {
  if (!query) return posts;
  const lowercaseQuery = query.toLowerCase();
  return posts.filter(post => 
    post.title.toLowerCase().includes(lowercaseQuery) ||
    post.excerpt.toLowerCase().includes(lowercaseQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}
