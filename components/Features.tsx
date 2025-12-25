import Link from 'next/link';
import { Sparkles, Code, Video, ArrowRight } from 'lucide-react';

export default function Features() {
  return (
    <section className="bg-[#1c1c1e] text-white py-20 px-6">
       <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
             <h2 className="text-3xl font-bold">What you get on Setapp.</h2>
             <p className="text-gray-400 text-sm max-w-xs md:text-right">
                The all-access pass to carefully selected Mac and iOS apps.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Large Card - Spans 2 cols */}
             <div className="md:col-span-2 bg-gradient-to-br from-[#F5BCD3] to-[#D98BA8] rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[400px] group">
                 <div className="relative z-10 max-w-md">
                     <div className="w-14 h-14 bg-white/30 backdrop-blur-md rounded-2xl mb-6 flex items-center justify-center shadow-sm">
                        <Sparkles className="w-7 h-7 text-white" />
                     </div>
                     <h3 className="text-3xl font-bold mb-3 text-[#1c1c1e]">Keep your Mac clean</h3>
                     <p className="text-[#1c1c1e]/80 text-lg">CleanMyMac X, Gemini, and more tools to optimize performance.</p>
                 </div>
                 {/* Abstract UI Mockup */}
                 <div className="absolute right-0 bottom-0 w-full md:w-2/3 h-3/4 bg-gradient-to-b from-white/20 to-transparent backdrop-blur-md rounded-tl-3xl border-t border-l border-white/30 p-6 shadow-2xl translate-x-10 translate-y-10 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-500">
                     <div className="w-full h-full bg-[#1c1c1e]/90 rounded-tl-2xl p-6 relative overflow-hidden">
                        {/* Fake UI */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 rounded-full border-4 border-pink-500 flex items-center justify-center">
                                <span className="text-pink-500 font-bold text-xl">5.2</span>
                            </div>
                            <div>
                                <div className="h-3 w-32 bg-gray-700 rounded mb-2"></div>
                                <div className="h-2 w-24 bg-gray-800 rounded"></div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="h-12 w-full bg-gray-800 rounded-lg flex items-center px-4">
                                <div className="w-4 h-4 rounded-full bg-green-500 mr-3"></div>
                                <div className="h-2 w-1/2 bg-gray-600 rounded"></div>
                            </div>
                             <div className="h-12 w-full bg-gray-800 rounded-lg flex items-center px-4">
                                <div className="w-4 h-4 rounded-full bg-yellow-500 mr-3"></div>
                                <div className="h-2 w-1/3 bg-gray-600 rounded"></div>
                            </div>
                        </div>
                     </div>
                 </div>
             </div>

             {/* Small Card 1 */}
             <div className="bg-[#FBF7EF] rounded-3xl p-8 relative overflow-hidden min-h-[350px] text-[#1c1c1e] group">
                 <div className="relative z-10">
                     <div className="w-12 h-12 bg-blue-500/10 rounded-xl mb-4 flex items-center justify-center text-blue-600">
                        <Code className="w-6 h-6" />
                     </div>
                     <h3 className="text-xl font-bold mb-2">Write code</h3>
                     <p className="text-gray-600 text-sm">Create stunning apps faster with the best dev tools.</p>
                 </div>
                 {/* Abstract UI Mockup */}
                 <div className="absolute left-6 right-6 bottom-[-60px] h-64 bg-[#1e1e1e] rounded-t-xl shadow-2xl p-4 group-hover:bottom-[-50px] transition-all duration-500">
                     <div className="flex gap-1.5 mb-3 border-b border-gray-700 pb-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                     </div>
                     <div className="space-y-2 font-mono text-[10px] text-green-400">
                         <div className="flex"><span className="text-purple-400 mr-2">import</span> React <span className="text-purple-400 mx-2">from</span> 'react';</div>
                         <div className="flex"><span className="text-blue-400 mr-2">function</span> App() {'{'}</div>
                         <div className="pl-4 text-white">return (</div>
                         <div className="pl-8 text-yellow-300">&lt;div&gt;Hello&lt;/div&gt;</div>
                         <div className="pl-4 text-white">)</div>
                         <div>{'}'}</div>
                     </div>
                 </div>
             </div>

             {/* Small Card 2 */}
             <div className="bg-[#1C2C5E] rounded-3xl p-8 relative overflow-hidden min-h-[350px] border border-blue-900/50 group">
                  <div className="relative z-10">
                     <div className="w-12 h-12 bg-blue-600 rounded-xl mb-4 flex items-center justify-center text-white shadow-lg shadow-blue-900/50">
                        <Video className="w-6 h-6" />
                     </div>
                     <h3 className="text-xl font-bold mb-2 text-white">Join meetings in a click</h3>
                     <p className="text-blue-200 text-sm">Meeter, Paste, and others.</p>
                 </div>
                 {/* Abstract UI Mockup */}
                  <div className="absolute right-[-30px] bottom-[-30px] w-3/4 h-3/4 bg-[#111] rounded-tl-xl border border-gray-700 p-4 shadow-2xl group-hover:right-[-20px] group-hover:bottom-[-20px] transition-all duration-500">
                      {/* Fake List */}
                      <div className="space-y-3">
                          <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg border-l-4 border-green-500">
                              <div className="h-2 w-16 bg-gray-500 rounded"></div>
                              <div className="ml-auto h-2 w-8 bg-gray-600 rounded"></div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg border-l-4 border-blue-500">
                              <div className="h-2 w-20 bg-gray-500 rounded"></div>
                              <div className="ml-auto h-2 w-8 bg-gray-600 rounded"></div>
                          </div>
                           <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg border-l-4 border-purple-500 opacity-50">
                              <div className="h-2 w-14 bg-gray-500 rounded"></div>
                              <div className="ml-auto h-2 w-8 bg-gray-600 rounded"></div>
                          </div>
                      </div>
                  </div>
             </div>
          </div>
          
          <div className="mt-12 text-center">
              <Link href="#" className="inline-flex items-center text-gray-400 hover:text-white transition font-medium">
                  View all apps <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
          </div>
          
           {/* Separator Line */}
          <div className="w-full border-t border-gray-800 mt-20"></div>
       </div>
    </section>
  )
}
