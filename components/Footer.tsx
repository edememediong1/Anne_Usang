import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="py-20 px-6 max-w-7xl mx-auto border-t border-gray-200 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="max-w-md">
          <h2 className="text-3xl font-serif mb-4">
            Your Vision, My Creation<br />
            Let&apos;s Bring It To Life
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            I Seriously Think It&apos;s Time You Got That Infrastructure Revamped Because Let&apos;s Be Honest, Your Brand Deserves Better Than A Clunky, Outdated Architecture. A Fresh, Modern Redesign Can Completely Transform How People Experience Your Site, Turning Casual Visitors Into Loyal Customers. Let&apos;s Level It Up.
          </p>
          <div className="mb-4">
            <p className="font-medium">Looking For Something <span className="italic font-serif">Unique?</span></p>
            <p className="font-medium">Feel Free To Share <span className="italic font-serif">Your Ideas!</span></p>
          </div>
          <p className="text-sm text-gray-500 mb-6">Tell us if we&apos;re the perfect fit to turn your amazing ideas into exceptional work!</p>
          <a href="mailto:anneusang@proton.me" className="inline-flex items-center justify-center bg-[#141414] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-black transition-colors w-full sm:w-auto">
            Drop us an email at anneusang@proton.me
          </a>
        </div>
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 relative">
          <Image src="/baebos4.jpg" alt="Anne Usang" fill className="object-cover grayscale" referrerPolicy="no-referrer" />
        </div>
      </div>
    </footer>
  );
}
