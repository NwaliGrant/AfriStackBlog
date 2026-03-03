// src/components/VideoSection.jsx
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Play, Clock, User } from "lucide-react";
import Button from "./ui/Button";
import Card from "./ui/Card";
import Badge from "./ui/Badge";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function VideoSection() {
  // Sample video data (move to data folder later)
  const videos = [
    {
      id: 1,
      title: "Building Your First API with Node.js",
      description: "Learn how to build a RESTful API from scratch in this beginner-friendly tutorial.",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      duration: "15:30",
      author: "John Doe",
      category: "Backend",
      views: "2.5k views"
    },
    {
      id: 2,
      title: "React 19 Crash Course",
      description: "Master the latest React features in just 20 minutes with practical examples.",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      duration: "20:45",
      author: "Jane Smith",
      category: "Frontend",
      views: "3.8k views"
    }
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      {/* Section Header */}
      <motion.div 
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-4">
          Latest <span className="text-[#0E7490] dark:text-[#22C55E]">Video</span> Tutorials
        </h2>
        <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
          Watch and learn from our expert-led video tutorials
        </p>
      </motion.div>

      {/* Video Cards Grid */}
      <motion.div 
        className="grid md:grid-cols-2 gap-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            variants={fadeInUp}
            className="group"
          >
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Video Thumbnail with Play Button */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3">
                  <Badge variant="dark" size="sm" className="bg-black/70 text-white border-none">
                    <Clock className="h-3 w-3 mr-1" />
                    {video.duration}
                  </Badge>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <Badge variant="accent" size="sm">
                    {video.category}
                  </Badge>
                </div>

                {/* Play Button Overlay */}
                <motion.div 
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 bg-[#0E7490] dark:bg-[#22C55E] rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <Play className="h-8 w-8 text-white ml-1" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Video Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0B1220] dark:text-[#F8FAFC] mb-2 group-hover:text-[#0E7490] dark:group-hover:text-[#22C55E] transition-colors">
                  {video.title}
                </h3>
                <p className="text-[#94A3B8] mb-4 line-clamp-2">
                  {video.description}
                </p>
                
                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-[#94A3B8]">
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {video.author}
                  </span>
                  <span>{video.views}</span>
                </div>

                {/* Watch Button */}
                <div className="mt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group/btn"
                  >
                    Watch Tutorial 
                    <Play className="h-4 w-4 ml-2 group-hover/btn:scale-110 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* View All Videos Link */}
      <motion.div 
        className="text-center mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <Button 
          variant="ghost" 
          className="gap-2 text-[#0E7490] dark:text-[#22C55E]"
        >
          View All Videos <Play className="h-4 w-4" />
        </Button>
      </motion.div>
    </section>
  );
}
