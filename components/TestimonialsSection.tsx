import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonial = TESTIMONIALS[index];

  return (
    <section className="py-16 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-cream dark:bg-gray-800 rounded-3xl p-8 lg:p-16 relative overflow-hidden shadow-md">
          {/* Background Image overlay */}
          <div className="absolute inset-0 z-0">
            <img
              alt="Background Nature"
              className="w-full h-full object-cover opacity-10"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp4QsxWJ3muv16usno_cKvia9zzcezlTl2hzzGbKZxgqty5DkBWgVfK_-5U0ITr9eMvcKGCBJqs8MIM9JyL9s9psQ0xcSSNlnYrra2nDkXXzGkJg35o9K9qpE4aaRaBTm3Dpvh68XrRWjpJIX_ZOlMBrqZizHRzFPDl39m9vBVASLsNtgmepHF_0janVdMWPiiLLYkNQLwEtrr1VCgZJXshfBIPpwfcjkacgso3DuxS_TG_Ow81TYNmKYnAW6IA9XVGus1vdPbeDg"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/90 to-transparent dark:from-gray-800 dark:via-gray-800/90"></div>
          </div>

          <div className="mb-10 relative z-10">
            <h2 className="font-display text-3xl font-bold text-primary dark:text-green-400 mb-2">
              What Our Guests Say
            </h2>
            <div className="flex items-center space-x-2 opacity-50">
              <div className="h-[1px] w-8 bg-gray-400"></div>
              <i className="fas fa-spa text-xs text-accent"></i>
              <div className="h-[1px] w-8 bg-gray-400"></div>
            </div>
          </div>

          <div className="bg-background-light dark:bg-gray-700 p-8 lg:p-12 rounded-lg shadow-xl max-w-2xl border-l-4 border-accent relative z-10 min-h-[300px] flex flex-col justify-center transition-all duration-500">
            <i className="fas fa-quote-left text-4xl text-accent/20 absolute top-8 left-8"></i>
            <div className="relative z-10 pl-4">
              <p className="text-lg italic text-gray-700 dark:text-gray-200 mb-6 font-display">
                "{testimonial.text}"
              </p>
              <div className="flex justify-end mb-6">
                <i className="fas fa-quote-right text-2xl text-accent"></i>
              </div>
              <div className="border-t border-dashed border-gray-300 dark:border-gray-600 mb-6"></div>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-cream border border-accent flex items-center justify-center mr-4">
                  <i className="far fa-user text-accent text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-primary dark:text-white">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Bamboo Image */}
          <div className="hidden lg:block absolute right-0 bottom-0 w-1/3 h-full pointer-events-none z-0">
            <img
              alt="Bamboo"
              className="absolute bottom-0 right-0 h-full object-contain opacity-60 rounded-br-3xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU3wuVqJEcd8YrMtwHFNPhp-ikIRktkKxucaxXdsExen5Wq8c3kjL_8DeXToF6jlfTsZPZKxzEPuos52MHk5Y-NfG-a1UeBiNIWCB3HDagJ8wPSjesdAxo24lpraKjPwW7IhdQR7VXzQlUIHnu_0HvZXntD9W6d6CRrbNaGTCE_4QQydSGSgYb_NMFg_yEgVGnGUwp0wmL0MzFhus2-6jj62LIn1tNDIcfTCxTdAKcp9fQ6R17L5MSK207QgutFWLrZnWVCIIwINg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;