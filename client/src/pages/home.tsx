import { useState } from "react";
import Header from "@/components/Header";
import StoriesSection from "@/components/StoriesSection";
import PostCard from "@/components/PostCard";
import BottomNavigation from "@/components/BottomNavigation";
import SearchModal from "@/components/SearchModal";
import CreatePostModal from "@/components/CreatePostModal";
import ProfileModal from "@/components/ProfileModal";
import { useQuery } from "@tanstack/react-query";
import { PostWithUser } from "@shared/schema";

export default function Home() {
  const [activeModal, setActiveModal] = useState<'search' | 'create' | 'profile' | null>(null);
  const [currentUserId] = useState("user-1"); // Mock current user

  const { data: posts, isLoading } = useQuery<PostWithUser[]>({
    queryKey: ["/api/posts"],
  });

  const handleModalOpen = (modal: 'search' | 'create' | 'profile') => {
    setActiveModal(modal);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto bg-white min-h-screen flex items-center justify-center">
        <div className="text-ig-gray">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative">
      <Header />
      <StoriesSection />
      
      <main className="pb-20">
        {posts?.map((post) => (
          <PostCard key={post.id} post={post} currentUserId={currentUserId} />
        ))}
      </main>
      
      <BottomNavigation onModalOpen={handleModalOpen} />
      
      {/* Modals */}
      <SearchModal 
        isOpen={activeModal === 'search'} 
        onClose={handleModalClose} 
      />
      <CreatePostModal 
        isOpen={activeModal === 'create'} 
        onClose={handleModalClose}
        currentUserId={currentUserId}
      />
      <ProfileModal 
        isOpen={activeModal === 'profile'} 
        onClose={handleModalClose}
        username="sarah_wilson"
      />
    </div>
  );
}
