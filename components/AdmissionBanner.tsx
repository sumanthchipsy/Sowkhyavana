import React from 'react';

const AdmissionBanner: React.FC = () => {
  return (
    <div className="relative mt-6 lg:-mt-16 z-20 container mx-auto px-4 mb-16 max-w-7xl">
      <div className="bg-primary dark:bg-green-900 rounded-lg p-6 lg:p-10 flex flex-col lg:flex-row items-center shadow-xl border-t-4 border-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
        
        <div className="mb-6 lg:mb-0 lg:mr-8 flex-shrink-0">
          <div className="w-20 h-20 rounded-full border-2 border-white/30 flex items-center justify-center">
            <i className="fas fa-spa text-4xl text-white"></i>
          </div>
        </div>
        
        <div className="flex-grow text-center lg:text-left text-white mb-6 lg:mb-0 w-full">
          <h3 className="font-display text-2xl font-bold mb-2">Sowkhyavana Admission Now Open</h3>
          <p className="text-base opacity-90 mb-4 max-w-2xl font-light mx-auto lg:mx-0">
            Booking for admission to Sowkhyavana is now open! Embark on a transformative wellness experience with our range of natural therapies, yoga, Ayurveda, and holistic treatments.
          </p>
          <div className="text-xs lg:text-sm opacity-80 border-t border-white/20 pt-3 mt-3 inline-block break-words w-full lg:w-auto">
            FOR DETAILS CONTACT : 9483932325 | 9945801594 | 0820-2544206 | 0820-2545025 | 0820-2544430
          </div>
        </div>
        
        <div className="flex-shrink-0">
          <button className="bg-accent hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded shadow-lg transition uppercase text-base">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdmissionBanner;