import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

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

          <div className="relative bg-[#7A556B] rounded-3xl overflow-hidden min-h-[500px] flex flex-col md:flex-row shadow-2xl">
             {/* Left Content */}
             <div className="p-10 md:p-16 flex flex-col justify-center md:w-1/2 z-10 relative">
                 <div className="absolute top-8 right-8 flex gap-2 md:hidden">
                    <ChevronLeft className="w-6 h-6 text-white/50" />
                    <ChevronRight className="w-6 h-6 text-white" />
                 </div>
                 
                 <blockquote className="text-2xl md:text-4xl font-medium leading-tight mb-8 drop-shadow-md">
                    "Musicians rely on Setapp to push the limits of their creativity dancing through tools for real-time to play."
                 </blockquote>
                 <div className="flex items-center gap-4">
                     <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition shadow-lg">
                         <ChevronRight className="w-6 h-6" />
                     </button>
                     <div className="text-sm">
                         <p className="font-bold">Jason M.</p>
                         <p className="text-white/80">Musician</p>
                     </div>
                 </div>
             </div>

             {/* Right Image Placeholder */}
             <div className="md:w-1/2 bg-[#5E3A4F] relative min-h-[300px] md:min-h-full overflow-hidden">
                 {/* Gradient Background */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-[#7A556B] to-[#9C7A8F]"></div>
                 
                 {/* Abstract representation of the person */}
                 <div className="absolute bottom-0 right-0 w-full h-full flex items-end justify-center">
                    <div className="w-[80%] h-[90%] bg-black/10 rounded-t-[100px] blur-sm transform translate-y-10"></div>
                     <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-black/20 absolute bottom-[-10%]">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                 </div>
                 
                 {/* Overlay Gradient for text readability if needed */}
                 <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#7A556B]/50 md:hidden"></div>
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
