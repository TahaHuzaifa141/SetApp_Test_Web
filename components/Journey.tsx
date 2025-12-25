import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, Play } from 'lucide-react';

export default function Journey() {
  return (
    <section className="bg-[#1c1c1e] text-white py-10 px-6 pb-24">
       <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
             <h2 className="text-3xl font-bold">Your Setapp journey.</h2>
             <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-sm text-gray-400">
                <span>Sports, Art, Development, and productivity.</span>
                <Link href="#" className="flex items-center text-white hover:underline">
                    See all stories <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
             </div>
          </div>

          <div className="relative bg-[#7A556B] rounded-3xl overflow-hidden min-h-[500px] flex flex-col md:flex-row shadow-2xl group">
             {/* Left Content */}
             <div className="p-10 md:p-16 flex flex-col justify-center md:w-1/2 z-10 relative">
                 <div className="absolute top-8 right-8 flex gap-2 md:hidden">
                    <ChevronLeft className="w-6 h-6 text-white/50" />
                    <ChevronRight className="w-6 h-6 text-white" />
                 </div>
                 
                 <blockquote className="text-2xl md:text-4xl font-medium leading-tight mb-8 drop-shadow-md">
                    "Musicians like Jason use Setapp to push the limits of their creativity, dancing through task for more time to play."
                 </blockquote>
                 <div className="flex items-center gap-4">
                     <button className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition shadow-lg pl-1">
                         <Play className="w-6 h-6 fill-current" />
                     </button>
                     <div className="text-sm">
                         <p className="font-bold text-lg">Jason Strack</p>
                         <p className="text-white/80">Musician</p>
                     </div>
                 </div>
             </div>

             {/* Right Image Placeholder */}
             <div className="md:w-1/2 bg-[#5E3A4F] relative min-h-[300px] md:min-h-full overflow-hidden">
                 {/* Gradient Background */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#7A556B] via-[#9C7A8F] to-[#5E3A4F]"></div>
                 
                 {/* Abstract representation of the person/video */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[80%] h-[80%] bg-black/20 rounded-2xl backdrop-blur-sm border border-white/10 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                        <Play className="w-20 h-20 text-white/50" />
                    </div>
                 </div>
                 
                 {/* Overlay Gradient for text readability if needed */}
                 <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#7A556B]/90 md:bg-gradient-to-l md:from-transparent md:to-[#7A556B]"></div>
             </div>
             
             {/* Carousel Arrows (Desktop) */}
              <div className="absolute top-8 right-8 hidden md:flex gap-4 z-20">
                 <button className="text-white/30 hover:text-white transition"><ChevronLeft className="w-8 h-8" /></button>
                 <button className="text-white hover:text-white/80 transition"><ChevronRight className="w-8 h-8" /></button>
             </div>
          </div>
          
          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
              <div className="w-2 h-2 rounded-full bg-white cursor-pointer"></div>
              <div className="w-2 h-2 rounded-full bg-gray-600 hover:bg-gray-500 cursor-pointer transition"></div>
              <div className="w-2 h-2 rounded-full bg-gray-600 hover:bg-gray-500 cursor-pointer transition"></div>
          </div>
       </div>
    </section>
  )
}
