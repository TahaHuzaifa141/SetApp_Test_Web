import { Search } from 'lucide-react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Hero() {
  return (
    <section className="relative bg-[#1F2022] text-white overflow-hidden min-h-[90vh] flex flex-col items-center pt-6 pb-20">
      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between mb-16 z-50 relative">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            {/* Logo */}
            <div className="w-8 h-8 relative">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#F6A96D]">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" fillOpacity="0.5"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
             <Link href="#" className="hover:text-white transition-colors">How it works</Link>
             <Link href="#" className="hover:text-white transition-colors">All apps</Link>
             <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
             <Link href="#" className="hover:text-white transition-colors">For Teams</Link>
             <Link href="#" className="hover:text-white transition-colors">Blog</Link>
             <Link href="#" className="hover:text-white transition-colors">Podcast</Link>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
             <div className="flex items-center gap-1 text-gray-400 hover:text-white cursor-pointer">
                 <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-5 h-auto rounded-sm opacity-80" />
             </div>
            <Link href="#" className="text-gray-300 hover:text-white transition-colors">Sign In</Link>
            <Link href="#" className="bg-transparent border border-gray-600 px-5 py-2 rounded-lg hover:border-gray-400 transition-colors">Try free</Link>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto px-4 mt-8 w-full">
          <div className="mb-10 flex flex-col items-center">
             {/* Center Logo Box */}
             <div className="w-24 h-24 mb-8 bg-[#000000] rounded-3xl flex items-center justify-center shadow-2xl border border-white/5">
                 <div className="w-12 h-12 text-[#F6A96D]">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                        <path d="M2 17L12 22L22 17" fillOpacity="0.7"/>
                        <path d="M2 12L12 17L22 12" fillOpacity="0.7"/>
                    </svg>
                 </div>
             </div>
             <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                 Dozens of apps.<br/>
                 One subscription.<br/>
                 $9.99
             </h1>
          </div>

          {/* Buttons Group */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full max-w-lg">
              <div className="relative w-full">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                       <Search className="h-5 w-5 text-gray-400" />
                   </div>
                   <input 
                      type="text" 
                      className="block w-full pl-12 pr-4 py-4 bg-white text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg text-lg" 
                      placeholder="Search for apps..." 
                   />
              </div>
              <div className="flex gap-2 shrink-0">
                  <button className="bg-white text-black w-14 h-14 rounded-xl flex items-center justify-center hover:bg-gray-100 transition shadow-lg">
                      <svg viewBox="0 0 384 512" className="w-6 h-6" fill="currentColor">
                         <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
                      </svg>
                  </button>
                  <button className="bg-white text-black w-14 h-14 rounded-xl flex items-center justify-center hover:bg-gray-100 transition shadow-lg">
                       <svg viewBox="0 0 24 24" className="w-6 h-6">
                           <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                           <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                           <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                           <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                       </svg>
                  </button>
              </div>
          </div>
          
          <p className="text-gray-400 text-sm font-medium max-w-sm">
              Power up your workflow with Setapp, a smart way to get apps.
          </p>
      </div>

      {/* Floating Badges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden max-w-7xl mx-auto w-full">
          {/* Top Left Group */}
          <Badge className="top-[25%] left-[5%] md:left-[10%] -rotate-12 bg-[#F6A96D] text-black w-32 h-28 rounded-2xl">
              <div className="w-8 h-8 bg-white/30 rounded-full mb-1 absolute top-2 left-2"></div>
             <span className="text-xs font-bold uppercase mb-1 opacity-70 mt-4">Work<br/>with<br/>pics</span>
          </Badge>
          
          <Badge className="top-[42%] left-[2%] md:left-[5%] rotate-6 bg-[#E0F2FE] text-blue-900 w-36 h-16 rounded-[1rem] z-0 flex-row gap-2">
             <span className="font-bold text-xs uppercase leading-tight">Boost<br/>Teamwork</span>
          </Badge>

          <Badge className="top-[55%] left-[8%] md:left-[15%] -rotate-6 bg-[#D1E8F5] text-black w-28 h-28 rounded-2xl flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest mb-1">Stay</span>
              <span className="font-bold">SECURE</span>
          </Badge>
          
           {/* New Circle Badge Left */}
           <Badge className="top-[32%] left-[18%] md:left-[22%] rotate-0 bg-white text-black w-20 h-20 rounded-full border border-gray-200">
             <div className="relative w-full h-full flex items-center justify-center">
                 <svg viewBox="0 0 100 100" className="w-full h-full absolute animate-spin-slow">
                     <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent"/>
                     <text className="text-[10px] uppercase font-bold tracking-widest">
                         <textPath href="#curve">VPN • AD BLOCKER • PDF •</textPath>
                     </text>
                 </svg>
             </div>
          </Badge>


          {/* Top Right Group */}
           <Badge className="top-[20%] right-[5%] md:right-[10%] rotate-6 bg-[#FBC98E] text-black w-32 h-16 rounded-xl">
             <span className="font-bold leading-tight text-center text-sm">FIX WIFI</span>
          </Badge>

           <Badge className="top-[30%] right-[15%] md:right-[18%] -rotate-6 bg-[#D1E8F5] text-black w-28 h-24 rounded-2xl">
             <span className="font-bold text-center leading-tight">PLAN<br/>YOUR<br/>DAY</span>
          </Badge>
          
           <Badge className="top-[45%] right-[2%] md:right-[5%] rotate-3 bg-[#F5BCD3] text-black w-36 h-20 rounded-xl">
             <span className="font-bold text-center leading-tight text-xs uppercase">Manage<br/>Your Mac</span>
          </Badge>
          
           <Badge className="top-[65%] right-[10%] md:right-[15%] -rotate-3 bg-[#FCA5A5] text-red-900 w-28 h-28 rounded-2xl border-none">
             <span className="font-bold text-center">CODE<br/>EASIER</span>
          </Badge>
          
          {/* New Circle Badge Right */}
           <Badge className="top-[38%] right-[10%] md:right-[8%] rotate-0 bg-white text-black w-20 h-20 rounded-full border border-gray-200 z-10">
             <div className="relative w-full h-full flex items-center justify-center">
                 <svg viewBox="0 0 100 100" className="w-full h-full absolute animate-spin-slow">
                     <path id="curve2" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent"/>
                     <text className="text-[10px] uppercase font-bold tracking-widest">
                         <textPath href="#curve2">CONVERT • HEIC • TO JPG •</textPath>
                     </text>
                 </svg>
             </div>
          </Badge>

      </div>
      
      {/* Bottom Separator Line */}
      <div className="absolute bottom-0 w-full flex justify-center">
         <div className="w-full max-w-6xl border-t border-gray-800"></div>
      </div>

    </section>
  )
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={twMerge(`absolute flex flex-col items-center justify-center p-4 shadow-xl transform transition hover:scale-110 cursor-default`, className)}>
            {children}
        </div>
    )
}
