import { Home, Search, PlusSquare, Heart, User } from "lucide-react";

interface BottomNavigationProps {
  onModalOpen: (modal: 'search' | 'create' | 'profile') => void;
}

export default function BottomNavigation({ onModalOpen }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ig-border">
      <div className="max-w-md mx-auto">
        <div className="flex justify-around py-2">
          <button className="p-3 text-ig-dark">
            <Home className="w-6 h-6" />
          </button>
          <button 
            className="p-3 text-ig-gray"
            onClick={() => onModalOpen('search')}
          >
            <Search className="w-6 h-6" />
          </button>
          <button 
            className="p-3 text-ig-gray"
            onClick={() => onModalOpen('create')}
          >
            <PlusSquare className="w-6 h-6" />
          </button>
          <button className="p-3 text-ig-gray">
            <Heart className="w-6 h-6" />
          </button>
          <button 
            className="p-3 text-ig-gray"
            onClick={() => onModalOpen('profile')}
          >
            <img 
              src="https://pixabay.com/get/g0e8a1f7be13531c794efbaa554a0655363db9d4f43687445481f810fd0d398d52f525c2927aeb189094053e76ab45f5c_1280.jpg" 
              alt="Your profile"
              className="w-6 h-6 rounded-full object-cover"
            />
          </button>
        </div>
      </div>
    </nav>
  );
}
