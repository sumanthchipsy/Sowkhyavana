import React, { useState, useEffect } from 'react';

const HERO_SLIDES = [
  {
    id: 1,
    title: "Revive with Sowkhyavana",
    subtitle: "Gentle, drugless healing in the lap of Nature.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChw7ejenH3bS5WAvykhBHCP0L8G5Csd6qwaLztABKXi0FbI6fEncDQnBTIpvOjGtjfEXCgrN2LcbJK4fLsyMaKhopQnbNOT58pryJtYUWIW2Lz2_ys0kc2N6ocHlNg0jgUyXzeEuDAXKjgIm5YQPIQSMoi6GHQCnEBd56OMEizInK-LZq6Bckqi38lkgYU42D1JixVVGxUw3RXu2ohmdDe5tstbt7m9tL61ZScEafo3AVmw1keE08LctiboVVAv6uvw3hksd4YA18",
    quote: true
  },
  {
    id: 2,
    title: "Harmony of Body, Mind & Soul",
    subtitle: "Experience the synergy of Yoga, Ayurveda, and Nature Cure in a serene environment.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    quote: false
  },
  {
    id: 3,
    title: "Rejuvenate Your Life",
    subtitle: "Find inner peace and physical vitality through our holistic wellness programs.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    quote: false
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="container mx-auto px-4 mt-0 lg:mt-6">
      <header className="relative bg-cream dark:bg-gray-900 pt-8 pb-12 lg:pt-16 lg:pb-32 overflow-hidden rounded-3xl">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-yellow-50 to-transparent dark:from-gray-800 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 relative z-10 flex flex-col lg:flex-row-reverse items-center">
          
          {/* Hero Image Slider (First on Mobile, Right on Desktop) */}
          <div className="lg:w-1/2 relative w-full px-4 lg:px-0 mb-8 lg:mb-0">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border-[12px] border-[#E6D5C3] dark:border-gray-700 h-64 lg:h-96 w-full bg-gray-100 dark:bg-gray-800 transform rotate-1 hover:rotate-0 transition duration-500">
              {HERO_SLIDES.map((s, idx) => (
                <img
                  key={s.id}
                  alt={s.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                    currentSlide === idx ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                  src={s.image}
                />
              ))}
            </div>
            
            {/* Floral Decorations (Simulated with Icons) */}
            <div className="absolute -top-6 -left-2 z-20 text-primary/80 dark:text-green-500/80">
              <i className="fas fa-leaf text-5xl transform -rotate-45 drop-shadow-lg"></i>
              <i className="fas fa-leaf text-3xl absolute top-6 -left-2 transform -rotate-90"></i>
            </div>
            <div className="absolute -bottom-6 -right-2 z-20 text-primary/80 dark:text-green-500/80">
               <i className="fas fa-leaf text-5xl transform rotate-135 drop-shadow-lg"></i>
               <i className="fas fa-leaf text-3xl absolute bottom-6 -right-2 transform rotate-90"></i>
            </div>
             <div className="absolute -bottom-4 left-4 z-20 text-primary/60 dark:text-green-500/60 lg:hidden">
               <i className="fas fa-leaf text-4xl transform rotate-45"></i>
            </div>

            <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-100 dark:bg-yellow-900 rounded-full blur-2xl opacity-50 -z-10"></div>
          </div>

          {/* Text Content (Second on Mobile, Left on Desktop) */}
          <div className="lg:w-1/2 lg:pr-12 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
            <div className="transition-all duration-500 ease-in-out transform w-full" key={currentSlide}>
              <h1 className="font-display text-3xl lg:text-5xl font-bold text-primary dark:text-green-400 mb-3 lg:mb-4 leading-tight relative animate-fade-in-up">
                {slide.quote && (
                  <span className="text-accent text-4xl lg:text-6xl absolute -ml-4 lg:-ml-8 -mt-2 lg:-mt-4 opacity-100">“</span>
                )}
                {slide.title}
                {slide.quote && (
                  <span className="text-accent text-4xl lg:text-6xl align-top opacity-100">”</span>
                )}
              </h1>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 font-medium mb-6 lg:mb-8 max-w-md mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {slide.subtitle}
              </p>
            </div>
            
            {/* Slider Indicators */}
            <div className="flex space-x-2 mb-6">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? "w-10 bg-accent" : "w-10 bg-primary/20 hover:bg-primary/40"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex space-x-4">
               <button 
                onClick={prevSlide}
                className="w-12 h-12 bg-cream dark:bg-gray-800 border border-primary/10 rounded shadow-sm flex items-center justify-center hover:bg-white transition text-primary"
               >
                 <i className="fas fa-chevron-left"></i>
               </button>
               <button 
                onClick={nextSlide}
                className="w-12 h-12 bg-cream dark:bg-gray-800 border border-primary/10 rounded shadow-sm flex items-center justify-center hover:bg-white transition text-primary"
               >
                 <i className="fas fa-chevron-right"></i>
               </button>
            </div>

          </div>

        </div>

        {/* SVG Wave Bottom */}
        <div className="absolute bottom-0 w-full pointer-events-none">
          <svg
            className="w-full h-auto text-white dark:text-gray-900 fill-current opacity-30 absolute bottom-0"
            viewBox="0 0 1440 320"
          >
            <path
              d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,133.3C672,117,768,139,864,160C960,181,1056,203,1152,197.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              fillOpacity="1"
            ></path>
          </svg>
          <svg
            className="w-full h-auto text-green-100 dark:text-green-900 fill-current opacity-20 absolute bottom-0 transform scale-y-125 origin-bottom"
            viewBox="0 0 1440 320"
          >
            <path
              d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              fillOpacity="1"
            ></path>
          </svg>
        </div>
      </header>
    </div>
  );
};

export default Hero;