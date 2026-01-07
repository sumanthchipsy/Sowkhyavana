import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar - Full Width Background, Boxed Content */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 relative z-50">
        <div className="container max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between relative">
          
          {/* Logo Box - Absolute relative to the Boxed Container */}
          {/* This aligns the logo with the left edge of the content, overlapping the nav bar below */}
          <div className="absolute top-0 left-4 lg:left-8 z-50 bg-white dark:bg-gray-800 shadow-xl rounded-b-xl px-4 py-3 w-40 lg:w-48 text-center hidden lg:block">
             <div className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full bg-cream dark:bg-gray-700 flex items-center justify-center mb-2">
                  <i className="fas fa-spa text-primary dark:text-green-400 text-3xl"></i>
                </div>
                <h1 className="font-display font-bold text-sm lg:text-base uppercase tracking-widest text-primary dark:text-green-400 leading-tight">
                  Sowkhyavana
                </h1>
                <p className="text-[10px] text-gray-500 font-medium tracking-wide">NATURE CURE & YOGA HOSPITAL</p>
             </div>
          </div>

          {/* Mobile Logo (Visible only on small screens) */}
          <div className="lg:hidden flex items-center">
              <i className="fas fa-spa text-primary text-2xl mr-2"></i>
              <span className="font-display font-bold text-primary text-lg">Sowkhyavana</span>
          </div>

          {/* Location Text - Pushed left to avoid logo area on Desktop */}
          <div className="hidden lg:flex items-center text-sm text-gray-600 dark:text-gray-400 ml-60">
            <i className="fas fa-map-marker-alt text-primary dark:text-accent mr-2 text-lg"></i>
            <span className="font-medium tracking-wide text-xs xl:text-sm">PARKALA NEAR MANIPAL, UDUPI-576107, KARNATAKA</span>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center border-2 border-accent/80 px-4 py-2 rounded hover:bg-cream transition group">
              <i className="fas fa-headset text-accent mr-2 group-hover:scale-110 transition-transform"></i>
              <span className="text-primary dark:text-white font-serif font-normal text-sm tracking-wider">HELPLINE</span>
            </button>
            <button className="bg-accent hover:bg-yellow-600 text-white px-5 py-2 rounded shadow-md font-serif font-normal text-sm tracking-wider uppercase transition-colors">
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar - Full Width Background, Boxed Content */}
      <nav className="bg-primary dark:bg-green-950 shadow-md relative z-40">
        <div className="container max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center h-14">
            
            {/* Mobile Menu Toggle */}
            <div className="lg:hidden w-full flex justify-between items-center">
               <span className="text-white/80 text-xs uppercase tracking-widest">Menu</span>
               <button 
                className="text-white focus:outline-none p-1"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
              </button>
            </div>

            {/* Desktop Navigation Links */}
            {/* Added padding-left to clear the logo which hangs down from above */}
            <div className="hidden lg:flex flex-1 items-center justify-start pl-60 space-x-6 xl:space-x-8">
              <a href="#" className="text-accent font-serif font-medium text-sm tracking-wider uppercase border-b-2 border-accent pb-0.5">Home</a>
              <a href="#" className="text-white/90 hover:text-accent font-serif font-medium text-sm tracking-wider uppercase transition-colors">About Us</a>
              <a href="#" className="text-white/90 hover:text-accent font-serif font-medium text-sm tracking-wider uppercase transition-colors flex items-center group">
                Treatment <i className="fas fa-plus text-[10px] ml-1 opacity-50 group-hover:opacity-100 transition-opacity"></i>
              </a>
              <a href="#" className="text-white/90 hover:text-accent font-serif font-medium text-sm tracking-wider uppercase transition-colors">Facilities</a>
              <a href="#" className="text-white/90 hover:text-accent font-serif font-medium text-sm tracking-wider uppercase transition-colors">Gallery</a>
              <a href="#" className="text-white/90 hover:text-accent font-serif font-medium text-sm tracking-wider uppercase transition-colors">News</a>
              <a href="#" className="text-white/90 hover:text-accent font-serif font-medium text-sm tracking-wider uppercase transition-colors">Contact Us</a>
            </div>

            {/* Social Icons - Right Aligned in the Box */}
            <div className="hidden lg:flex items-center space-x-2">
              {SOCIAL_LINKS.map((link, idx) => (
                <a
                  key={idx}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all duration-300"
                  href={link.href}
                >
                  <i className={`${link.icon} text-xs`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-primary dark:bg-green-900 border-t border-white/10 px-4 py-4 absolute w-full left-0 top-full shadow-xl flex flex-col space-y-4">
             <a className="text-accent font-serif tracking-wider uppercase text-sm block" href="#">Home</a>
             <a className="text-white hover:text-accent font-serif tracking-wider uppercase text-sm block" href="#">About Us</a>
             <a className="text-white hover:text-accent font-serif tracking-wider uppercase text-sm flex items-center justify-between" href="#">
               Treatment <i className="fas fa-plus text-xs"></i>
             </a>
             <a className="text-white hover:text-accent font-serif tracking-wider uppercase text-sm block" href="#">Facilities</a>
             <a className="text-white hover:text-accent font-serif tracking-wider uppercase text-sm block" href="#">Gallery</a>
             <a className="text-white hover:text-accent font-serif tracking-wider uppercase text-sm block" href="#">News</a>
             <a className="text-white hover:text-accent font-serif tracking-wider uppercase text-sm block" href="#">Contact Us</a>
             
             <div className="pt-4 border-t border-white/10 flex space-x-4">
               {SOCIAL_LINKS.map((link, idx) => (
                  <a key={idx} href={link.href} className="text-white/70 hover:text-accent">
                    <i className={link.icon}></i>
                  </a>
               ))}
             </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Header;