import { ArrowLeft, Search } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white z-50">
      <div className="p-4">
        <div className="flex items-center space-x-3 mb-4">
          <button onClick={onClose} className="text-ig-dark">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-ig-gray w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full pl-10 pr-4 py-2 bg-ig-bg rounded-lg border-none outline-none text-ig-dark"
              autoFocus
            />
          </div>
        </div>
        
        <div className="text-center py-20">
          <Search className="w-16 h-16 text-ig-gray mb-4 mx-auto" />
          <p className="text-ig-gray">Start typing to search for users, tags, or places</p>
        </div>
      </div>
    </div>
  );
}
