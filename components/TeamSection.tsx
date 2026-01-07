import React, { useState, useEffect, useRef } from 'react';
import { TEAM_MEMBERS } from '../constants';

const TeamSection: React.FC = () => {
  const totalMembers = TEAM_MEMBERS.length;
  // Start at the beginning of the second set (middle) for infinite scrolling capability in both directions
  const [currentIndex, setCurrentIndex] = useState(totalMembers);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Triple the list: [Prev Set (Clones), Current Set (Originals), Next Set (Clones)]
  // This ensures we always have content to slide into before snapping back.
  const extendedMembers = [...TEAM_MEMBERS, ...TEAM_MEMBERS, ...TEAM_MEMBERS];

  const handleTransitionEnd = () => {
    // If we've scrolled past the second set (to the right), snap back to the start of the second set
    if (currentIndex >= 2 * totalMembers) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex - totalMembers);
    } 
    // If we've scrolled into the first set (to the left), snap forward to the end of the second set
    else if (currentIndex < totalMembers) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex + totalMembers);
    }
  };

  // Re-enable transition after a snap occurs (using a small delay to ensure the snap render completes)
  useEffect(() => {
    if (!isTransitioning) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isTransitioning]);

  const nextSlide = () => {
    if (!isTransitioning) return;
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (!isTransitioning) return;
    setCurrentIndex((prev) => prev - 1);
  };

  // Helper component for rendering individual team cards
  const TeamCard = ({ member }: { member: typeof TEAM_MEMBERS[0] }) => (
    <div
      className={`
        bg-cream dark:bg-gray-800 rounded-lg px-6 pt-6 pb-20 relative border border-gray-100 dark:border-gray-700 
        transition-all duration-300 group mx-auto w-full max-w-sm h-full
        opacity-90 hover:opacity-100 hover:border-accent hover:shadow-xl hover:scale-105 hover:z-10
      `}
    >
      {/* Corner Accents - Visible on Hover */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gray-400 transition-opacity duration-300 opacity-50 group-hover:opacity-100"></div>
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gray-400 transition-opacity duration-300 opacity-50 group-hover:opacity-100"></div>
      
      <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow mb-4">
        <img
          alt={member.name}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
          src={member.image}
        />
      </div>
      <h3 className="font-bold text-primary dark:text-white font-display text-lg">
        {member.name}
      </h3>
      <p className="text-accent text-sm font-bold uppercase">{member.role}</p>
      
      {/* Button: Visible by default on mobile (opacity-100). On Desktop (lg), hidden (opacity-0) until hover (group-hover:opacity-100). */}
      <div className="absolute bottom-6 left-0 w-full flex justify-center transition-all duration-300 opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
        <button className="bg-accent text-white text-xs font-bold py-1.5 px-4 rounded uppercase tracking-wider hover:bg-yellow-600 transition shadow-sm">
          View Details
        </button>
      </div>
    </div>
  );

  return (
    <section className="pt-16 pb-8 lg:py-16 bg-background-light dark:bg-background-dark relative">
      {/* Inject CSS variables for slide width: 100% on mobile, 25% on desktop */}
      <style>{`
        :root { --slide-pct: 100%; }
        @media (min-width: 1024px) {
          :root { --slide-pct: 25%; }
        }
      `}</style>

      <div className="container mx-auto px-4 lg:px-8 max-w-7xl text-center">
        <h2 className="font-display text-3xl font-bold text-primary dark:text-green-400 mb-2">
          Meet the Sowkhyavana Team
        </h2>
        <div className="flex items-center justify-center space-x-2 mb-12 opacity-50">
          <div className="h-[1px] w-12 bg-gray-400"></div>
          <i className="fas fa-spa text-xs text-accent"></i>
          <div className="h-[1px] w-12 bg-gray-400"></div>
        </div>

        {/* Carousel Container */}
        {/* Added py-12 to create buffer space for hover:scale-105 so it doesn't get clipped by overflow-hidden */}
        <div className="relative overflow-hidden px-[18px] lg:px-0 py-12 -my-4">
          
          {/* Sliding Track */}
          <div 
             className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-in-out' : ''}`}
             style={{
               // Translate calculation based on current index and items per view (defined via CSS var)
               transform: `translateX(calc(-${currentIndex} * var(--slide-pct)))`
             }}
             onTransitionEnd={handleTransitionEnd}
          >
             {extendedMembers.map((member, idx) => (
                // Slide Item Wrapper
                <div 
                  key={idx} 
                  className="w-full lg:w-1/4 flex-shrink-0 px-2 lg:px-4"
                > 
                  <TeamCard member={member} />
                </div>
             ))}
          </div>
          
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <button 
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-accent text-accent hover:bg-accent hover:text-white transition flex items-center justify-center z-10 bg-white dark:bg-gray-800 focus:outline-none"
            aria-label="Previous Team Member"
          >
            <i className="fas fa-chevron-left text-sm"></i>
          </button>
          <button 
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-accent text-accent hover:bg-accent hover:text-white transition flex items-center justify-center z-10 bg-white dark:bg-gray-800 focus:outline-none"
            aria-label="Next Team Member"
          >
            <i className="fas fa-chevron-right text-sm"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;