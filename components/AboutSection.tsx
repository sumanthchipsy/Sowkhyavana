import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 bg-background-light dark:bg-background-dark relative">
      <div className="container mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 lg:p-16 shadow-xl max-w-5xl mx-auto border border-gray-100 dark:border-gray-700 relative overflow-hidden">
          {/* Decorative Blobs */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-accent/5 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-primary/5 blur-3xl"></div>
          
          <div className="relative z-10 text-center">
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-3">About Sowkhyavana</h4>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary dark:text-green-400 mb-6 leading-tight max-w-3xl mx-auto">
              With the view of extending Nature cure treatments to the common people, the hospital was inaugurated.
            </h2>
            
            <div className="flex items-center justify-center space-x-2 mb-8 opacity-50">
              <div className="h-[1px] w-12 bg-gray-400"></div>
              <i className="fas fa-spa text-xs text-accent"></i>
              <div className="h-[1px] w-12 bg-gray-400"></div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg max-w-4xl mx-auto">
              The hospital is located near the Srinivasa Prasanna Someshwara Temple managed by Karnataka Rajyotsava Awardee Shantivana Trust ® Srikshetra Dharamasthala. It is situated in the midst of greenery and beauty of nature. It's a calm place with all facilities and amenities available.
            </p>
            
            <a
              className="inline-block bg-accent hover:bg-yellow-600 text-white font-bold py-3 px-10 rounded shadow-lg transition uppercase text-sm tracking-wider"
              href="#"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;