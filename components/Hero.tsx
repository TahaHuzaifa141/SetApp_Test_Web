import { Search } from 'lucide-react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Hero() {
  return (
    <section className="relative bg-[#1c1c1e] text-white overflow-hidden min-h-[90vh] flex flex-col items-center pt-6 pb-20">
      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between mb-16 z-50 relative">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            {/* Logo */}
            <div className="w-8 h-8 relative">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" fillOpacity="0.5"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
            Setapp
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
             <Link href="#" className="hover:text-white transition-colors">How it works</Link>
             <Link href="#" className="hover:text-white transition-colors">All apps</Link>
             <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
             <Link href="#" className="hover:text-white transition-colors">For teams</Link>
             <Link href="#" className="hover:text-white transition-colors">Blog</Link>
             <Link href="#" className="hover:text-white transition-colors">Help</Link>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
            <Link href="#" className="text-gray-300 hover:text-white transition-colors">Log in</Link>
            <Link href="#" className="bg-transparent border border-gray-600 px-5 py-2 rounded-lg hover:border-gray-400 transition-colors">Sign up</Link>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto px-4 mt-8 w-full">
          <div className="mb-10 flex flex-col items-center">
             {/* Center Logo Box */}
             <div className="w-20 h-20 mb-8 bg-[#2C2C2E] rounded-3xl flex items-center justify-center shadow-2xl border border-white/5">
                 <div className="w-10 h-10 text-[#F6A96D]">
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

          {/* Search Bar */}
          <div className="relative w-full max-w-md mx-auto mb-6">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-500" />
              </div>
              <input 
                type="text" 
                className="block w-full pl-12 pr-12 py-3.5 rounded-xl leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none shadow-lg text-sm font-medium"
                placeholder="I want to..."
              />
              <div className="absolute inset-y-0 right-2 flex items-center">
                  <button className="p-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                      <span className="font-bold text-xs text-gray-600">G</span>
                  </button>
              </div>
          </div>
          
          <p className="text-gray-500 text-sm font-medium">
              Taming your ambition will pause a subscription away.
          </p>
      </div>

      {/* Floating Badges */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden max-w-7xl mx-auto w-full">
          {/* Top Left Group */}
          <Badge className="top-[20%] left-[5%] md:left-[10%] -rotate-12 bg-[#F6A96D] text-black w-28 h-24">
             <span className="text-xs font-bold uppercase mb-1 opacity-70">Don't</span>
             <span className="font-bold leading-tight">PAY TWICE</span>
          </Badge>
          
          <Badge className="top-[35%] left-[2%] md:left-[5%] rotate-6 bg-[#D1E8F5] text-black w-32 h-24 rounded-[2rem] z-0">
             <div className="absolute inset-2 border border-black/10 rounded-[1.5rem]"></div>
             <span className="font-bold text-center leading-tight relative z-10">STAY<br/>SECURE</span>
          </Badge>

          <Badge className="top-[55%] left-[8%] md:left-[15%] -rotate-6 bg-[#E0F2FE] text-blue-900 w-24 h-24 rounded-full flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest mb-1">Stay</span>
              <span className="font-bold">FOCUSED</span>
          </Badge>

          {/* Top Right Group */}
           <Badge className="top-[20%] right-[5%] md:right-[10%] rotate-12 bg-[#FBC98E] text-black w-28 h-24">
             <span className="font-bold leading-tight text-center">PLAN<br/>YOUR DAY</span>
          </Badge>

           <Badge className="top-[40%] right-[2%] md:right-[5%] -rotate-6 bg-[#F5BCD3] text-black w-32 h-20 rounded-2xl">
             <span className="font-bold">UNLEASH<br/>YOUR MAC</span>
          </Badge>
          
           <Badge className="top-[60%] right-[10%] md:right-[15%] rotate-6 bg-[#FCA5A5] text-red-900 w-28 h-28 rounded-full border-4 border-white/20 border-dashed">
             <span className="font-bold text-center">CODE<br/>EASIER</span>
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
