// src/components/PostCard.jsx
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

export default function PostCard({ post }) {
  const { slug, title, excerpt, date, readTime, category, image } = post;

  return (
    <Card className="overflow-hidden group h-full flex flex-col">
      {/* Image */}
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6 flex-1 flex flex-col">
        {/* Category Badge */}
        <div className="mb-3">
          <Badge variant="accent" size="sm">
            {category}
          </Badge>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-[#0E7490] dark:group-hover:text-[#22C55E] transition-colors">
          <Link to={`/blog/${slug}`}>
            {title}
          </Link>
        </h3>
        
        {/* Excerpt */}
        <p className="text-[#94A3B8] mb-4 line-clamp-3 flex-1">
          {excerpt}
        </p>
        
        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-[#94A3B8] mb-4">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {readTime}
          </span>
        </div>
        
        {/* Read More Button */}
       {/* NEW WAY - without asChild */}
        <Link to={`/blog/${slug}`}>
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-1 w-full justify-between group/btn"
          >
            Read Article 
            <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
