import { useQuery } from "@tanstack/react-query";
import { StoryWithUser } from "@shared/schema";

export default function StoriesSection() {
  const { data: stories } = useQuery<StoryWithUser[]>({
    queryKey: ["/api/stories"],
  });

  if (!stories) {
    return null;
  }

  return (
    <div className="border-b border-ig-border bg-white">
      <div className="flex space-x-4 p-4 overflow-x-auto">
        {stories.map((story) => (
          <div key={story.id} className="flex-shrink-0 text-center">
            <div className="story-ring w-16 h-16">
              <div className="story-inner w-full h-full">
                <img 
                  src={story.user.avatarUrl || story.imageUrl} 
                  alt={`${story.user.username} story`}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            <p className="text-xs text-ig-dark mt-1 max-w-[60px] truncate">
              {story.user.username}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
