/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, Reply, MoreHorizontal, Flag } from "lucide-react";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import Card from "./ui/Card";

// Mock comments data
const mockComments = [
  {
    id: 1,
    author: {
      name: "Emeka Okafor",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "Senior Developer",
      badge: "Top Contributor"
    },
    content: "This is exactly what I've been looking for! The explanation about scalability patterns really helped me understand how to structure my Node.js APIs. Thanks for sharing!",
    date: "2 hours ago",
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
        date: "1 hour ago",
        likes: 8
      }
    ]
  },
  {
    id: 3,
    author: {
      name: "Kwame Asante",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      role: "Tech Lead",
      badge: "Expert"
    },
    content: "Have you considered writing about deployment strategies? Would love to see how you handle CI/CD for these APIs.",
    date: "5 hours ago",
    likes: 12,
    replies: []
  }
];

export default function CommentSection() {
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyContent, setReplyContent] = useState("");

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    // Add new comment logic here
    console.log("New comment:", newComment);
    setNewComment("");
  };

  const handleSubmitReply = (commentId) => {
    if (!replyContent.trim()) return;
    
    // Add reply logic here
    console.log("Reply to", commentId, ":", replyContent);
    setReplyingTo(null);
    setReplyContent("");
  };

  return (
    <Card className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">
          Discussion ({comments.length + comments.reduce((acc, c) => acc + c.replies.length, 0)})
        </h3>
        <Badge variant="outline" className="cursor-pointer hover:border-[#0E7490]">
          <Flag className="h-3 w-3 mr-1" />
          Report
        </Badge>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmitComment} className="mb-8">
        <div className="flex gap-4">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
            alt="Your avatar"
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts..."
              className="w-full px-4 py-3 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors min-h-[100px]"
            />
            <div className="flex justify-end mt-3">
              <Button type="submit" size="sm">
                Post Comment
              </Button>
            </div>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment, index) => (
          <motion.div
            key={comment.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Main Comment */}
            <div className="flex gap-4">
              <img 
                src={comment.author.avatar} 
                alt={comment.author.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <div className="bg-[#F8FAFC] dark:bg-[#0B1220] rounded-lg p-4 border border-[#94A3B8]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-[#0B1220] dark:text-[#F8FAFC]">
                      {comment.author.name}
                    </span>
                    <span className="text-sm text-[#94A3B8]">•</span>
                    <span className="text-sm text-[#94A3B8]">{comment.date}</span>
                    {comment.author.badge && (
                      <Badge variant="accent" size="sm" className="ml-2">
                        {comment.author.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-[#0B1220] dark:text-[#F8FAFC] mb-3">
                    {comment.content}
                  </p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 text-sm text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{comment.likes}</span>
                    </button>
                    <button 
                      onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                      className="flex items-center gap-1 text-sm text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors"
                    >
                      <Reply className="h-4 w-4" />
                      <span>Reply</span>
                    </button>
                    <button className="text-sm text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Reply Form */}
                {replyingTo === comment.id && (
                  <div className="mt-3 ml-12">
                    <div className="flex gap-3">
                      <img 
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                        alt="Your avatar"
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="flex-1">
                        <textarea
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                          placeholder={`Reply to ${comment.author.name}...`}
                          className="w-full px-3 py-2 text-sm rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
                          rows="2"
                        />
                        <div className="flex justify-end gap-2 mt-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setReplyingTo(null)}
                          >
                            Cancel
                          </Button>
                          <Button 
                            size="sm"
                            onClick={() => handleSubmitReply(comment.id)}
                          >
                            Post Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Replies */}
                {comment.replies.length > 0 && (
                  <div className="mt-3 ml-12 space-y-3">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="flex gap-3">
                        <img 
                          src={reply.author.avatar} 
                          alt={reply.author.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="flex-1">
                          <div className="bg-[#F8FAFC] dark:bg-[#0B1220]/50 rounded-lg p-3 border border-[#94A3B8]/20">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm text-[#0B1220] dark:text-[#F8FAFC]">
                                {reply.author.name}
                              </span>
                              <span className="text-xs text-[#94A3B8]">•</span>
                              <span className="text-xs text-[#94A3B8]">{reply.date}</span>
                            </div>
                            <p className="text-sm text-[#0B1220] dark:text-[#F8FAFC] mb-2">
                              {reply.content}
                            </p>
                            <button className="flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#0E7490] dark:hover:text-[#22C55E] transition-colors">
                              <ThumbsUp className="h-3 w-3" />
                              <span>{reply.likes}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
