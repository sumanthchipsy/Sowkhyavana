import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary dark:bg-black text-white mt-4 lg:mt-20">
      <div className="container mx-auto px-4 pb-12 pt-16 relative max-w-7xl">
        {/* Floating Logo Badge - Positioned relative to the boxed container */}
        <div className="absolute top-0 left-4 transform -translate-y-1/2 bg-white dark:bg-gray-800 p-4 shadow-xl rounded-lg border-t-4 border-accent w-64 text-center z-10 hidden md:block">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-cream dark:bg-gray-700 flex items-center justify-center mb-2">
              <i className="fas fa-spa text-primary text-3xl"></i>
            </div>
            <h2 className="text-primary dark:text-green-400 font-bold font-display uppercase tracking-widest text-sm">
              Sowkhyavana
            </h2>
            <p className="text-[10px] text-gray-500 mb-2">NATURE CURE & YOGA HOSPITAL</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-10 md:pt-0">
          
          {/* Contact Info */}
          <div className="lg:pl-10 space-y-4 pt-14">
            <div className="flex items-start space-x-3">
              <i className="fas fa-map-marker-alt text-accent mt-1"></i>
              <p className="text-sm text-gray-300">
                Sowkhyavana, Pareeka, Parkala,<br />
                Near Manipal, Udupi-576107, Karnataka
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <i className="fas fa-phone-alt text-accent"></i>
              <p className="text-sm text-gray-300">+91 9945801594 | +91 9483932325</p>
            </div>
            <div className="flex items-center space-x-3">
              <i className="fas fa-tty text-accent"></i>
              <p className="text-sm text-gray-300">
                0820-2544206 | 0820-2545025 | 0820-2544430
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <i className="far fa-envelope text-accent"></i>
              <p className="text-sm text-gray-300">pareeka@shridharmasthala.org</p>
            </div>
            
            <div className="flex space-x-4 mt-10">
              {SOCIAL_LINKS.map((link, idx) => (
                <a key={idx} className="text-accent hover:text-white transition" href={link.href}>
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-accent font-bold text-lg mb-6 font-display">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {[
                "About Us", "Therapies", "Facilities", "Gallery", "Tarif", "Rules", "News"
              ].map((link, i) => (
                <li key={i} className="flex items-center group">
                  <span className="text-accent mr-2 group-hover:ml-2 transition-all">❖</span>
                  <a className="hover:text-accent transition" href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Map */}
          <div className="relative">
            <h3 className="text-accent font-bold text-lg mb-6 font-display">Location</h3>
            <div className="relative p-1 bg-white/10 rounded overflow-hidden h-48">
              <iframe
                title="Sowkhyavana Location"
                allowFullScreen
                className="w-full h-full rounded"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Sowkhyavana+Nature+Cure+%26+Yoga+Hospital+Udupi&t=&z=13&ie=UTF8&iwloc=&output=embed"
                style={{ border: 0 }}
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0f2e1b] dark:bg-black border-t border-white/10 py-4 text-center">
        <p className="text-sm text-accent/80 capitalize tracking-wider">
          Developed By Sumanth
        </p>
      </div>
    </footer>
  );
};

export default Footer;