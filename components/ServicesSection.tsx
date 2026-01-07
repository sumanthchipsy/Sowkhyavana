import React, { useState } from 'react';
import { SERVICES } from '../constants';

const ServicesSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextService = () => {
    setCurrentIndex((prev) => (prev + 1) % SERVICES.length);
  };

  const prevService = () => {
    setCurrentIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const service = SERVICES[currentIndex];

  return (
    <section className="py-20 bg-cream dark:bg-gray-900">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header & Controls */}
        <div className="flex justify-between items-end mb-12 relative z-10 flex-wrap gap-4 px-2">
          <div>
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">What we do</h4>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary dark:text-green-400">
              Our Approach to Holistic Wellness
            </h2>
            <div className="flex items-center space-x-2 mt-4 opacity-50">
              <div className="h-[1px] w-8 bg-gray-400"></div>
              <i className="fas fa-spa text-xs text-accent"></i>
              <div className="h-[1px] w-8 bg-gray-400"></div>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button 
              onClick={prevService}
              className="w-12 h-12 rounded-full border border-primary/20 text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-accent transition flex items-center justify-center focus:outline-none"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={nextService}
              className="w-12 h-12 rounded-full bg-accent text-white hover:bg-yellow-600 transition flex items-center justify-center shadow-lg focus:outline-none"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row relative z-10 lg:h-[550px]">
          <div className="lg:w-7/12 relative group overflow-hidden h-80 lg:h-full">
            <img
              key={`img-${service.id}`}
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105 animate-fade-in"
              src={service.image}
            />
             {/* Overlay gradient for text readability if needed */}
             <div className="absolute inset-0 bg-black/10 lg:bg-transparent pointer-events-none"></div>
          </div>
          
          <div className="lg:w-5/12 p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-gray-800 relative">
             {/* Decorative leaf */}
            <div className="absolute top-6 right-6 opacity-5 pointer-events-none">
              <i className="fas fa-leaf text-8xl text-primary"></i>
            </div>
            
            <div className="mb-8 inline-block p-4 bg-cream dark:bg-gray-700 rounded-full w-20 h-20 flex items-center justify-center border border-accent/20">
              <img
                alt="Service Icon"
                className="w-10 h-10 opacity-80"
                src={service.icon}
              />
            </div>
            
            <h3 className="font-display text-3xl font-bold text-primary dark:text-white mb-2">
              {service.title}
            </h3>
            <h4 className="font-serif italic text-accent mb-6 text-lg">
              {service.subtitle}
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-base mb-8 leading-relaxed">
              {service.description}
            </p>
            
            <div className="border-t border-dashed border-gray-200 dark:border-gray-700 w-full mb-8"></div>
            
            <div className="flex space-x-4">
              <a
                className="px-6 py-3 border border-primary text-primary dark:text-white dark:border-gray-400 font-bold uppercase rounded hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-primary transition text-center flex-1 text-sm tracking-wide"
                href="#"
              >
                Learn More
              </a>
              <a
                className="px-6 py-3 bg-accent text-white font-bold uppercase rounded hover:bg-yellow-600 transition shadow-lg text-center flex-1 text-sm tracking-wide"
                href="#"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;