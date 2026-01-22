import React from 'react';
import Image from 'next/image';
import { Coffee, Settings, QrCode } from 'lucide-react';

/**
 * Hero component for BAUST Tea Bar
 * Minimalist, centered layout with brand logo, heading, and action buttons.
 */
const Hero = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfcf0] px-4 py-8">
      <div className="max-w-lg w-full text-center space-y-8 flex flex-col items-center">
        {/* Logo Section */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#fef3c7] overflow-hidden">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/f78e2da1-4f76-4631-92e1-d3db9eb995b1-baust-tea-bar-web-app-vercel-app/assets/images/baust-logo-1.jpg"
              alt="BAUST Tea Bar Logo"
              width={160}
              height={160}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#6B3419] tracking-tight px-2 uppercase leading-tight">
            BAUST TEA<br />BAR
          </h1>
          <p className="text-base sm:text-lg text-[#78350f]/70 font-medium px-4 max-w-md mx-auto">
            Order delicious snacks, beverages, and sweets from BAUST Tea Bar.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 w-full max-w-sm mx-auto pt-8">
          <button 
            type="button"
            className="whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#6B3419] border bg-white hover:bg-[#6B3419]/5 px-6 w-full text-lg h-14 font-bold border-[#6B3419] text-[#6B3419] rounded-lg shadow-sm transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Coffee className="h-5 w-5" />
            Teachers Login
          </button>

          <button 
            type="button"
            className="whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-black px-6 w-full text-lg h-14 font-bold bg-[#18181b] hover:bg-black text-white rounded-lg shadow-md transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Settings className="h-5 w-5" />
            Management Section
          </button>

          <button 
            type="button"
            className="whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#6B3419] px-6 w-full text-lg h-14 font-bold bg-[#6B3419] hover:bg-[#522813] text-white rounded-lg shadow-md transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <QrCode className="h-5 w-5" />
            Scan to View Menu
          </button>
        </div>

        {/* Location Footer Text */}
        <div className="pt-12">
          <p className="text-[12px] uppercase tracking-[0.1em] text-[#78350f]/40 font-bold">
            BAUST • E&ME CANTONMENT • SAIDPUR
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;