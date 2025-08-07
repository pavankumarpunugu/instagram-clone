import { useState } from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { PostWithUser } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface PostCardProps {
  post: PostWithUser;
  currentUserId: string;
}

export default function PostCard({ post, currentUserId }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [showDoubleTapHeart, setShowDoubleTapHeart] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", `/api/posts/${post.id}/like`, { userId: currentUserId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handleLike = () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikesCount(prev => newLikedState ? prev! + 1 : prev! - 1);
    likeMutation.mutate();
  };

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikesCount(prev => prev! + 1);
      likeMutation.mutate();
    }
    
    setShowDoubleTapHeart(true);
    setTimeout(() => setShowDoubleTapHeart(false), 1000);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "now";
    if (diffInHours < 24) return `${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)}w`;
    return "1m";
  };

  return (
    <article className="bg-white border-b border-ig-border">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <img 
            src={post.user.avatarUrl || ""} 
            alt={`${post.user.username} profile`}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-sm text-ig-dark">{post.user.username}</p>
            {post.location && (
              <p className="text-xs text-ig-gray">{post.location}</p>
            )}
          </div>
        </div>
        <button className="text-ig-dark">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Post Image */}
      <div className="relative" onDoubleClick={handleDoubleTap}>
        <img 
          src={post.imageUrl} 
          alt="Post"
          className="w-full aspect-square object-cover"
        />
        {showDoubleTapHeart && (
          <div className="double-tap-heart">
            <i className="fas fa-heart"></i>
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex space-x-4">
            <button onClick={handleLike} className="transition-colors">
              <Heart 
                className={`w-6 h-6 ${
                  isLiked 
                    ? 'text-red-500 fill-red-500 heart-animation' 
                    : 'text-ig-dark hover:text-ig-gray'
                }`}
              />
            </button>
            <button>
              <MessageCircle className="w-6 h-6 text-ig-dark hover:text-ig-gray transition-colors" />
            </button>
            <button>
              <Send className="w-6 h-6 text-ig-dark hover:text-ig-gray transition-colors" />
            </button>
          </div>
          <button>
            <Bookmark className="w-6 h-6 text-ig-dark hover:text-ig-gray transition-colors" />
          </button>
        </div>

        {/* Likes */}
        <p className="font-semibold text-sm text-ig-dark mb-1">
          {likesCount?.toLocaleString()} likes
        </p>

        {/* Caption */}
        {post.caption && (
          <div className="text-sm">
            <span className="font-semibold text-ig-dark">{post.user.username}</span>
            <span className="text-ig-dark ml-1">{post.caption}</span>
          </div>
        )}

        {/* View Comments */}
        {post.commentsCount && post.commentsCount > 0 && (
          <button className="text-ig-gray text-sm mt-1">
            View all {post.commentsCount} comments
          </button>
        )}

        {/* Timestamp */}
        <p className="text-ig-gray text-xs mt-1 uppercase">
          {formatTimestamp(post.createdAt!)}
        </p>
      </div>
    </article>
  );
}
