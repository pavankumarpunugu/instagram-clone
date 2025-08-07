import { ArrowLeft, MoreHorizontal } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { User, PostWithUser } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
}

export default function ProfileModal({ isOpen, onClose, username }: ProfileModalProps) {
  const { data: user } = useQuery<User>({
    queryKey: [`/api/users/${username}`],
    enabled: isOpen,
  });

  const { data: userPosts } = useQuery<PostWithUser[]>({
    queryKey: [`/api/posts/user/${user?.id}`],
    enabled: !!user?.id && isOpen,
  });

  if (!isOpen) return null;

  if (!user) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="text-ig-gray">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50">
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onClose} className="text-ig-dark">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2 className="font-semibold text-lg text-ig-dark">{user.username}</h2>
          <button className="text-ig-dark">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>
        
        {/* Profile Header */}
        <div className="flex items-start space-x-4 mb-6">
          <img 
            src={user.avatarUrl || ""} 
            alt="Profile picture"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex justify-around text-center mb-3">
              <div>
                <div className="font-semibold text-ig-dark">{user.postsCount}</div>
                <div className="text-sm text-ig-gray">posts</div>
              </div>
              <div>
                <div className="font-semibold text-ig-dark">
                  {user.followersCount && user.followersCount >= 1000 
                    ? `${(user.followersCount / 1000).toFixed(1)}k`
                    : user.followersCount
                  }
                </div>
                <div className="text-sm text-ig-gray">followers</div>
              </div>
              <div>
                <div className="font-semibold text-ig-dark">{user.followingCount}</div>
                <div className="text-sm text-ig-gray">following</div>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full py-1.5 px-4 text-sm font-semibold text-ig-dark border-ig-border"
            >
              Edit Profile
            </Button>
          </div>
        </div>
        
        {/* Bio */}
        <div className="mb-6">
          <div className="font-semibold text-ig-dark mb-1">{user.displayName}</div>
          {user.bio && (
            <div className="text-ig-dark text-sm whitespace-pre-line">{user.bio}</div>
          )}
        </div>
        
        {/* Post Grid */}
        <div className="grid grid-cols-3 gap-1">
          {userPosts?.map((post) => (
            <img 
              key={post.id}
              src={post.imageUrl} 
              alt={`Post by ${user.username}`}
              className="aspect-square object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
