import Link from 'next/link';
import { Home, Youtube, PenTool, Mail, Sun } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-gray-200 shadow-sm">
      <Link href="/" className="flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
        Home <Home className="w-4 h-4" />
      </Link>
      <div className="w-px h-4 bg-gray-300"></div>
      <Link href="/youtube" className="flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
        <Youtube className="w-4 h-4" />
      </Link>
      <Link href="/blogs" className="flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
        <PenTool className="w-4 h-4" />
      </Link>
      <Link href="/contact" className="flex items-center gap-2 text-sm font-medium hover:text-gray-600 transition-colors">
        <Mail className="w-4 h-4" />
      </Link>
      <div className="w-px h-4 bg-gray-300"></div>
      <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
        <Sun className="w-4 h-4" />
      </button>
      <Link href="/contact" className="bg-[#141414] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-black transition-colors">
        Book a Call
      </Link>
    </nav>
  );
}
