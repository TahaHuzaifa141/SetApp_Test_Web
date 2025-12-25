import Link from 'next/link';
import { Globe, Twitter, Facebook, Instagram, Youtube, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1c1c1e] text-white pt-10 pb-10 px-6 relative z-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
            {/* CTA Section */}
            <div className="bg-[#FBF7EF] rounded-3xl p-10 md:p-16 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                <div className="max-w-xl z-10 text-[#1c1c1e]">
                    <div className="w-16 h-16 mb-6 text-[#F6A96D]">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                            <path d="M2 17L12 22L22 17" fillOpacity="0.7"/>
                            <path d="M2 12L12 17L22 12" fillOpacity="0.7"/>
                        </svg>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                        Superpowers starting $9.99/month.
                        <br/>
                        Free for 7 days.
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 mt-8">
                        <button className="bg-[#1c1c1e] text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition">
                            Download now
                        </button>
                         <button className="bg-transparent border border-gray-300 px-8 py-4 rounded-xl font-bold hover:border-gray-500 transition">
                            Show more features
                        </button>
                    </div>
                </div>
                {/* Decorative Elements */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#F6A96D]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            {/* Footer Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16 text-sm">
                <div className="col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2 font-bold text-xl mb-6">
                         <div className="w-6 h-6 text-[#F6A96D]">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                                <path d="M2 17L12 22L22 17" fillOpacity="0.7"/>
                                <path d="M2 12L12 17L22 12" fillOpacity="0.7"/>
                            </svg>
                        </div>
                        Setapp
                    </div>
                </div>
                
                <div>
                    <h4 className="font-bold mb-4 text-white">Apps</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><Link href="#" className="hover:text-white">Mac apps</Link></li>
                        <li><Link href="#" className="hover:text-white">iOS apps</Link></li>
                        <li><Link href="#" className="hover:text-white">Collections</Link></li>
                        <li><Link href="#" className="hover:text-white">Top apps</Link></li>
                        <li><Link href="#" className="hover:text-white">New arrivals</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Setapp</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><Link href="#" className="hover:text-white">Pricing</Link></li>
                        <li><Link href="#" className="hover:text-white">For Teams</Link></li>
                        <li><Link href="#" className="hover:text-white">How it works</Link></li>
                        <li><Link href="#" className="hover:text-white">About us</Link></li>
                        <li><Link href="#" className="hover:text-white">Careers</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-white">Help</h4>
                    <ul className="space-y-3 text-gray-400">
                        <li><Link href="#" className="hover:text-white">Support Center</Link></li>
                        <li><Link href="#" className="hover:text-white">Blog</Link></li>
                        <li><Link href="#" className="hover:text-white">Contacts</Link></li>
                        <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-white">Terms of Use</Link></li>
                    </ul>
                </div>
                
                 <div className="col-span-2 lg:col-span-1">
                    <h4 className="font-bold mb-4 text-white">Stay in touch</h4>
                     <div className="flex gap-4 mb-6">
                        <Link href="#" className="text-gray-400 hover:text-white"><Twitter className="w-5 h-5" /></Link>
                        <Link href="#" className="text-gray-400 hover:text-white"><Instagram className="w-5 h-5" /></Link>
                        <Link href="#" className="text-gray-400 hover:text-white"><Youtube className="w-5 h-5" /></Link>
                        <Link href="#" className="text-gray-400 hover:text-white"><Facebook className="w-5 h-5" /></Link>
                    </div>
                    
                    <div className="mt-6">
                        <h4 className="font-bold mb-2 text-white">Subscribe to our newsletter</h4>
                        <div className="flex gap-2 border-b border-gray-600 pb-2">
                            <input type="email" placeholder="Email address" className="bg-transparent border-none outline-none text-white placeholder-gray-500 w-full" />
                            <button className="text-gray-400 hover:text-white"><ArrowRight className="w-5 h-5" /></button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-xs text-gray-500">
                <div className="flex items-center gap-2 mb-4 md:mb-0">
                    <span>© 2025 Setapp Limited.</span>
                </div>
                <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 hover:text-gray-900">
                        <Globe className="w-4 h-4" />
                        English
                    </button>
                </div>
            </div>
        </div>
    </footer>
  )
}
