import { Camera, Heart, Send } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 bg-white border-b border-ig-border z-50 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Camera className="text-ig-dark text-xl" />
          <h1 className="font-bold text-xl text-ig-dark font-ig">Instagram</h1>
        </div>
        <div className="flex items-center space-x-4">
          <Heart className="text-ig-dark w-6 h-6" />
          <Send className="text-ig-dark w-6 h-6" />
        </div>
      </div>
    </header>
  );
}
