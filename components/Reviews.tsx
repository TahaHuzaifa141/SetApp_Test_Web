import { Twitter, Facebook, Youtube, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      text: "Have been using Setapp for almost two years, and I have to say it's the best and the most cost effective way of having apps on Mac.",
      author: "Juan M-Lyons",
      role: "@juanmlyons",
      bg: "bg-[#4B5EAA]", // Blueish
      icon: Twitter,
      iconColor: "text-blue-300"
    },
    {
      id: 2,
      text: "My favorite ❤️ from Setapp: Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.",
      author: "Michael Leishman",
      role: "@mleish",
      bg: "bg-[#E6AA7D]", // Peachy
      icon: Twitter, // Assuming twitter based on handle, icon in design might be different but looks like social
      iconColor: "text-pink-600"
    },
    {
      id: 3,
      text: "For those of you that wonder where I discover all the awesome apps for my Mac that I use, a lot of them come from Setapp!",
      author: "Malcolm H",
      role: "Tech YouTuber",
      bg: "bg-[#6A4C6D]", // Purple/Brownish
      icon: Facebook,
      iconColor: "text-blue-500"
    }
  ];

  return (
    <section className="bg-[#fff] text-[#1c1c1e] py-20 px-6 rounded-t-[3rem] -mt-10 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
           <div>
               <h2 className="text-3xl font-bold mb-2">Setapp in your words.</h2>
               <p className="text-gray-500 text-sm">What do people think about Setapp?</p>
           </div>
           <div className="flex gap-3">
               <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition">
                   <Facebook className="w-5 h-5" />
               </button>
               <button className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center hover:bg-sky-600 transition">
                   <Twitter className="w-5 h-5" />
               </button>
               <button className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition">
                   <Youtube className="w-5 h-5" />
               </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {reviews.map((review) => (
                <div key={review.id} className={clsx("rounded-2xl p-8 flex flex-col justify-between h-[300px] text-white shadow-lg transition hover:transform hover:-translate-y-1", review.bg)}>
                    <p className="text-lg font-medium leading-relaxed">
                        {review.text}
                    </p>
                    <div className="flex justify-between items-end mt-4">
                        <div>
                            <p className="font-bold text-sm">{review.author}</p>
                            <p className="text-xs opacity-80">{review.role}</p>
                        </div>
                        <review.icon className={clsx("w-5 h-5", review.iconColor)} />
                    </div>
                </div>
            ))}
        </div>

        {/* Carousel Navigation (Visual only for now since it's a grid on large screens) */}
        <div className="flex justify-between items-center">
             <div className="flex gap-2">
                 {/* Placeholder for potential dots if it were a carousel on mobile */}
             </div>
             <div className="flex gap-2 text-gray-400">
                  <ChevronLeft className="w-6 h-6 cursor-pointer hover:text-gray-800" />
                  <ChevronRight className="w-6 h-6 cursor-pointer hover:text-gray-800" />
             </div>
        </div>
        
        {/* Mobile Dots (centered) */}
        <div className="flex justify-center gap-3 mt-4 md:hidden">
            <div className="w-2 h-2 rounded-full bg-gray-800 cursor-pointer"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300 cursor-pointer"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300 cursor-pointer"></div>
        </div>
      </div>
    </section>
  );
}
