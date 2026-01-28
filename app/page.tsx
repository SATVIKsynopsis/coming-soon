'use client';

import React from 'react';
import { Mail, Instagram, Twitter } from 'lucide-react';

export default function ComingSoon() {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="flex justify-start items-center px-6 py-4 md:px-12 border-b border-gray-800/50 backdrop-blur-sm bg-black/80">
        <div className="text-5xl font-black tracking-tighter">
  <span className="text-[#79CA00]">Thrift</span>
  <span className="text-pink-500">X</span>
</div>

      </nav>

      {/* Main Content */}
      <main className="relative min-h-[calc(100vh-80px)] flex flex-col">
        {/* Decorative dots */}
        <div className="absolute top-10 left-8 w-4 h-4 rounded-full bg-[#FF1493] shadow-lg shadow-[#FF1493]/50"></div>
        <div className="absolute bottom-32 right-12 w-3 h-3 rounded-full bg-[#00FF00] shadow-lg shadow-[#00FF00]/50"></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-[#00FF00] opacity-60"></div>

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-6 py-16 md:py-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl w-full items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter -space-x-1">
                  <span className="text-white">COMING</span>
                  <br />
                  <span className="text-[#FF1493]">SOON</span>
                </h1>
                <p className="text-lg text-gray-300 font-light">
                  Something extraordinary is brewing. The ultimate street style and thrift destination is preparing to launch.
                </p>
              </div>

              {/* About Section */}
              <div className="space-y-6 pt-6 border-t border-gray-700">
                <div className="bg-gradient-to-br from-gray-900/60 to-gray-950/40 p-6 rounded-2xl border border-gray-700/50 backdrop-blur-sm hover:border-[#FF1493]/30 transition">
                  <h2 className="text-3xl font-black mb-3 tracking-tight">
                    <span className="text-[#00FF00]">ABOUT</span> <span className="text-white">US</span>
                  </h2>
                  <p className="text-gray-300 leading-relaxed">
                    We're dedicated to bringing you the freshest collection of curated vintage pieces, street fashion finds, and one-of-a-kind treasures. Our mission is to empower style enthusiasts to express their unique personality through sustainable, affordable fashion.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-900/40 to-gray-950/60 p-6 rounded-2xl border border-gray-700/50 backdrop-blur-sm hover:border-[#00FF00]/30 transition">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FF1493]"></span>
                    What We Offer
                  </h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start gap-3 group">
                      <span className="text-[#FF1493] font-bold text-lg group-hover:text-[#00FF00] transition">•</span>
                      <span className="group-hover:text-white transition">Carefully curated vintage and thrift collections</span>
                    </li>
                    <li className="flex items-start gap-3 group">
                      <span className="text-[#FF1493] font-bold text-lg group-hover:text-[#00FF00] transition">•</span>
                      <span className="group-hover:text-white transition">Exclusive street style pieces from top brands</span>
                    </li>
                    <li className="flex items-start gap-3 group">
                      <span className="text-[#FF1493] font-bold text-lg group-hover:text-[#00FF00] transition">•</span>
                      <span className="group-hover:text-white transition">Premium quality at unbeatable prices</span>
                    </li>
                    <li className="flex items-start gap-3 group">
                      <span className="text-[#FF1493] font-bold text-lg group-hover:text-[#00FF00] transition">•</span>
                      <span className="group-hover:text-white transition">Fast, reliable shipping to your doorstep</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Newsletter */}
              <div className="space-y-4 pt-6 border-t border-gray-700">
               
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden md:flex justify-center items-center">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Large decorative circles */}
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border-2 border-[#FF1493] opacity-15 blur-sm"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full border-2 border-[#00FF00] opacity-15 blur-sm"></div>
                <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full border border-[#FF1493] opacity-10"></div>

                {/* Content box */}
                <div className="relative z-10 bg-gradient-to-br from-gray-900/80 to-gray-950/80 border border-gray-700/60 p-8 rounded-3xl backdrop-blur-sm hover:border-[#FF1493]/50 transition shadow-2xl">
                  <div className="space-y-6">
                    <div className="h-40 bg-gradient-to-br from-gray-800/50 via-gray-900/30 to-gray-950/50 rounded-2xl flex items-center justify-center border border-gray-700/50 hover:border-[#00FF00]/30 transition shadow-inner">
                      <div className="text-center">
                        <p className="text-[#00FF00] text-sm font-bold mb-3 uppercase tracking-widest">Launching</p>
                        <p className="text-white text-4xl font-black">SOON</p>
                        <div className="mt-3 flex justify-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#FF1493]"></div>
                          <div className="w-2 h-2 rounded-full bg-[#00FF00]"></div>
                          <div className="w-2 h-2 rounded-full bg-[#FF1493]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3 border-t border-gray-700/50 pt-6">
                      <p className="text-gray-400 text-sm uppercase tracking-widest">Premium Thrift Experience</p>
                      <p className="text-[#FF1493] font-bold text-lg">Exclusive collections curated for style lovers</p>
                      <div className="pt-3 flex gap-2">
                        <div className="h-1 flex-1 bg-gradient-to-r from-[#FF1493] to-transparent rounded-full"></div>
                        <div className="h-1 flex-1 bg-gradient-to-r from-[#00FF00] to-transparent rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center py-16 md:py-20 border-t border-gray-800/50 bg-gradient-to-b from-black via-gray-950/30 to-black">
          <div className="space-y-2 mb-6">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-1 h-1 rounded-full bg-[#FF1493]"></div>
              <div className="w-1 h-1 rounded-full bg-[#00FF00]"></div>
              <div className="w-1 h-1 rounded-full bg-[#FF1493]"></div>
            </div>
            <p className="text-lg md:text-xl font-bold">
              <span className="text-white">We are opening </span>
              <span className="text-[#FF1493] inline-block">soon</span>
              <span className="text-white"> to</span>
            </p>
          </div>
          <p className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-2 tracking-tighter">
            <span className="text-white">SERVICE YOUR </span>
            <br />
            <span className="text-[#00FF00]">LOCATION</span>
          </p>
          <p className="text-gray-400 mt-8 max-w-2xl mx-auto leading-relaxed">
            Get ready for an unparalleled thrift and street style experience. We'll be in your area very soon!
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-8 mt-10">
            <a href="https://www.instagram.com/thriftx_india?igsh=MXhxNW9qMXp1Yjl3eA==" className="group">
              <div className="w-12 h-12 rounded-full bg-gray-900/50 border border-gray-700/50 flex items-center justify-center group-hover:border-[#00FF00] group-hover:bg-[#00FF00]/10 transition">
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-[#00FF00] transition" />
              </div>
            </a>
           
          </div>
        </div>
      </main>
    </div>
  );
}
