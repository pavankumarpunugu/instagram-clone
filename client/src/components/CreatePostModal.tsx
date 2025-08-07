import { useState } from "react";
import { X, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserId: string;
}

export default function CreatePostModal({ isOpen, onClose, currentUserId }: CreatePostModalProps) {
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [location, setLocation] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const createPostMutation = useMutation({
    mutationFn: async (postData: { userId: string; imageUrl: string; caption?: string; location?: string }) => {
      await apiRequest("POST", "/api/posts", postData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({
        title: "Post created!",
        description: "Your post has been shared successfully.",
      });
      onClose();
      setCaption("");
      setImageUrl("");
      setLocation("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!imageUrl.trim()) {
      toast({
        title: "Error",
        description: "Please provide an image URL.",
        variant: "destructive",
      });
      return;
    }

    createPostMutation.mutate({
      userId: currentUserId,
      imageUrl: imageUrl.trim(),
      caption: caption.trim() || undefined,
      location: location.trim() || undefined,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white z-50">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onClose} className="text-ig-dark">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-semibold text-lg text-ig-dark">New Post</h2>
          <Button 
            onClick={handleSubmit}
            disabled={createPostMutation.isPending}
            className="bg-ig-blue text-white font-semibold px-4 py-1 text-sm"
          >
            {createPostMutation.isPending ? "Sharing..." : "Share"}
          </Button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ig-dark mb-2">
              Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full p-3 border border-ig-border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-ig-dark mb-2">
              Location (optional)
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Add location..."
              className="w-full p-3 border border-ig-border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-ig-dark mb-2">
              Caption
            </label>
            <Textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption..."
              className="w-full p-3 border border-ig-border rounded-lg resize-none"
              rows={3}
            />
          </div>
          
          {imageUrl && (
            <div className="border border-ig-border rounded-lg overflow-hidden">
              <img 
                src={imageUrl} 
                alt="Preview" 
                className="w-full aspect-square object-cover"
                onError={() => {
                  toast({
                    title: "Invalid image",
                    description: "The image URL is not valid.",
                    variant: "destructive",
                  });
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
