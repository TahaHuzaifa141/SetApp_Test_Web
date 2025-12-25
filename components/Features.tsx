import Link from 'next/link';
import { Monitor, Code, Video, ArrowRight, Mic, Trash2, Shield, Zap } from 'lucide-react';

export default function Features() {
  return (
    <section className="bg-[#1c1c1e] text-white py-20 px-6">
       <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
             <h2 className="text-3xl font-bold">What you get on Setapp.</h2>
             <p className="text-gray-400 text-sm max-w-xs md:text-right">
                With a single monthly subscription at $9.99, you get 240+ apps for your Mac.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Large Card - Spans 2 cols */}
             <div className="md:col-span-2 bg-[#E5A8BA] rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[400px] group">
                 <div className="relative z-10 max-w-md">
                     <div className="w-14 h-14 bg-gradient-to-br from-white to-gray-100 rounded-2xl mb-6 flex items-center justify-center shadow-md border border-white/50">
                        <Monitor className="w-8 h-8 text-[#E33E8C]" />
                     </div>
                     <h3 className="text-3xl font-bold mb-3 text-[#1c1c1e]">Keep your Mac clean</h3>
                     <p className="text-[#1c1c1e]/80 text-lg">Remove junk, scan for malware, wipe email attachments</p>
                 </div>
                 {/* Abstract UI Mockup */}
                 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-[60%] h-[90%] translate-x-10 md:translate-x-0">
                     {/* Window */}
                     <div className="w-full h-full bg-[#8A6A80] rounded-tl-2xl rounded-bl-2xl shadow-2xl p-4 flex gap-4 border border-white/10 relative overflow-hidden">
                        {/* Sidebar */}
                        <div className="w-1/3 h-full flex flex-col gap-2 pt-8 pl-2">
                             <div className="h-2 w-16 bg-white/20 rounded mb-4"></div>
                             <div className="h-6 w-full bg-white/20 rounded-l-lg"></div>
                             <div className="h-2 w-20 bg-white/10 rounded"></div>
                             <div className="h-2 w-16 bg-white/10 rounded"></div>
                             <div className="mt-4 h-2 w-12 bg-white/20 rounded"></div>
                             <div className="h-2 w-24 bg-white/10 rounded"></div>
                             <div className="h-2 w-20 bg-white/10 rounded"></div>
                        </div>
                        
                        {/* Main Content */}
                        <div className="flex-1 pt-8 relative">
                             <h4 className="text-white font-bold text-lg mb-2">System Junk</h4>
                             <p className="text-white/60 text-xs mb-6 max-w-[150px]">Clean your system to achieve maximum performance and reclaim free space.</p>
                             
                             {/* Features List */}
                             <div className="space-y-4">
                                 <div className="flex gap-3">
                                     <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center">
                                         <Zap className="w-3 h-3 text-white" />
                                     </div>
                                     <div>
                                         <div className="h-2 w-24 bg-white/20 rounded mb-1"></div>
                                         <div className="h-1.5 w-32 bg-white/10 rounded"></div>
                                     </div>
                                 </div>
                                  <div className="flex gap-3">
                                     <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center">
                                         <Trash2 className="w-3 h-3 text-white" />
                                     </div>
                                     <div>
                                         <div className="h-2 w-20 bg-white/20 rounded mb-1"></div>
                                         <div className="h-1.5 w-28 bg-white/10 rounded"></div>
                                     </div>
                                 </div>
                             </div>

                             {/* Big Circle Graphic */}
                             <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-[#E33E8C] to-[#C2185B] rounded-full flex items-center justify-center shadow-2xl border-4 border-white/10">
                                 <div className="w-32 h-32 border-4 border-white/30 rounded-full flex items-center justify-center">
                                     <div className="w-4 h-4 bg-white rounded-full absolute top-6 right-10"></div>
                                     <div className="w-16 h-24 border-4 border-white rounded-full"></div>
                                 </div>
                             </div>
                        </div>
                     </div>
                 </div>
             </div>

             {/* Small Card 1 */}
             <div className="bg-[#FBF7EF] rounded-3xl p-8 relative overflow-hidden min-h-[350px] text-[#1c1c1e] group">
                 <div className="relative z-10">
                     <div className="w-12 h-12 bg-[#4285F4] rounded-xl mb-4 flex items-center justify-center text-white shadow-lg">
                        <Code className="w-6 h-6" />
                     </div>
                     <h3 className="text-xl font-bold mb-2">Write code</h3>
                     <p className="text-gray-600 text-sm">Create applications in more than 25 languages</p>
                 </div>
                 {/* Abstract UI Mockup */}
                 <div className="absolute left-6 right-6 bottom-[-60px] h-64 bg-[#1e1e1e] rounded-t-xl shadow-2xl p-4 group-hover:bottom-[-50px] transition-all duration-500">
                     <div className="flex gap-1.5 mb-3 border-b border-gray-700 pb-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                     </div>
                     <div className="space-y-2 font-mono text-[10px] text-green-400">
                         <div className="flex"><span className="text-purple-400 mr-2">def</span> permute(charset, string, result):</div>
                         <div className="flex pl-4 text-gray-400"># Recursively calculate...</div>
                         <div className="flex pl-4"><span className="text-blue-400 mr-2">if</span> result == False:</div>
                         <div className="pl-8 text-white">result = []</div>
                     </div>
                 </div>
             </div>

             {/* Small Card 2 */}
             <div className="bg-[#2D455F] rounded-3xl p-8 relative overflow-hidden min-h-[350px] group">
                 <div className="relative z-10">
                      <div className="w-12 h-12 bg-[#4285F4] rounded-xl mb-4 flex items-center justify-center text-white shadow-lg">
                         <Video className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Join meetings in a click</h3>
                      <p className="text-white/70 text-sm">Get Meeter Pro to schedule all calls.</p>
                 </div>
                 
                  {/* Abstract UI Mockup */}
                 <div className="absolute left-6 right-6 bottom-[-60px] h-64 bg-[#1c1c1e] rounded-t-xl shadow-2xl p-4 border border-white/10 group-hover:bottom-[-50px] transition-all duration-500">
                      <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-2">
                         <span className="text-xs font-bold text-gray-400">Meeter</span>
                         <div className="flex gap-1">
                              <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                              <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                         </div>
                      </div>
                      <div className="space-y-3">
                         <div className="bg-[#2D2D30] p-2 rounded-lg flex justify-between items-center">
                             <div className="text-[10px]">
                                 <p className="text-white font-bold">Client Sync</p>
                                 <p className="text-gray-500">10:00 - 11:00 AM</p>
                             </div>
                             <button className="bg-blue-600 text-white text-[10px] px-2 py-1 rounded">Join Call</button>
                         </div>
                          <div className="bg-[#2D2D30] p-2 rounded-lg flex justify-between items-center">
                             <div className="text-[10px]">
                                 <p className="text-white font-bold">Team Review</p>
                                 <p className="text-gray-500">14:00 - 15:00 PM</p>
                             </div>
                             <button className="bg-blue-600 text-white text-[10px] px-2 py-1 rounded">Join Call</button>
                         </div>
                      </div>
                 </div>
             </div>
          </div>
          
          <div className="flex justify-center mt-12">
             <Link href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium">
                 View all apps <ArrowRight className="w-4 h-4" />
             </Link>
          </div>
       </div>
    </section>
  );
}