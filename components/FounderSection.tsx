import React from 'react';

const FounderSection: React.FC = () => {
  return (
    <section className="py-16 bg-background-light dark:bg-background-dark relative overflow-hidden">
      {/* Background Mandala 1 */}
      <div className="absolute top-10 left-10 opacity-20 transform -rotate-12 pointer-events-none">
        <img
          alt="Mandala"
          className="w-32 h-32"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2Y0laHpV770FBy1qF30NPmen82jrLisHRLzIBALKegy-BDjYEpAB6fDiTfcfh1JfrH4jkibhYkwxj-NGV6K3-BJ_QdUVyvCgUsjk2YOKdZpHuTNXVhE0JwVEbpmCjF07XosuUPyDAH6Lj6zPouF7Vl7SCVtFxbYRpMlbfGu4XsvFGrS5B1owduYTkLIrrjuE3k7hNuuDiMTjsZIYwQwhq-sxMCNv9cR5L0jsrqP3B58lvU9rQsz0NzMiqixCKqcHSpNC026yyxZs"
        />
      </div>
      {/* Background Mandala 2 */}
      <div className="absolute bottom-10 right-10 opacity-20 transform rotate-45 pointer-events-none">
        <img
          alt="Mandala"
          className="w-40 h-40"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfJ5_Op4oaK5M1NRu5kW-4XPNqPdvXDptqwGgPeLcM_7JU4EadVotlidEemE4R5OYpo5Maqm0ePqfh-VD2IEqasYusXi8sSelwfDe4IZOD9btBX0X37HKUdoxmwtH8KDRUNyXu8FaIMSSU301ok_x21vdu9EMfZf_qgBltN1uIQh8CLCqCOiImvAw1K_8zvjZRiIi1joDw3v_S_D9DsPSdGGI0OCd9H8rl6q7kuPTgsNPGrOJXuQCnn0XUtBAakG6MKxDQRgU-hHs"
        />
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* Portrait */}
          <div className="relative">
            <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-cream shadow-2xl relative z-10">
              <img
                alt="Dr. D. Veerendra Heggade"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2p50gsTRJ3OacaFyc25VYCFtHbgyMSUL_XOlxE9dSE3xx5h7-D_D95wbwZdj2dd3aHUTRRCheXAFf4P7Ep68u80fl1TghTTLzX0GrOPT6QSK55lEOJ25GunYvKvEUAFI7WOBXZ1zf8Sy9xBVaABQzh84alZubXBjvbdQXYIQ85QwrA3kBKXrE2vWPFHELSdrytQ5OYD8ZeQSHsAQH9OEzSlzoWJaQDHjmqUqBXMboLackmDnaj_5Vkals5iCQ6t3M2RT6pHiIT-s"
              />
            </div>
            {/* Spinning Rings */}
            <div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dashed border-accent/40 rounded-full animate-spin-slow"
              style={{ animationDuration: "60s" }}
            ></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-dotted border-primary/20 rounded-full"></div>
          </div>

          {/* Text Info */}
          <div className="lg:w-1/2 text-center lg:text-left relative z-10">
            <h4 className="text-accent font-bold uppercase tracking-widest text-sm mb-2">The founder</h4>
            <h2 className="font-display text-3xl font-bold text-primary dark:text-green-400 mb-6">
              Dr. D. Satish Heggade
            </h2>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300 text-base leading-relaxed text-justify">
              <p>
                The present Pattadhikari of Sri Kshethra Dharmasthala, Pujya Dr. D. Satish Heggade,has redefined and redrafted the role and relevance of the temples, not just as a service to the society, but to the entire mankind.
              </p>
              <p>
                A multifarious personality, whose deeds are visible in the multiple initiatives and institutions, created for the larger benefit to the society and welfare of the people at large.
              </p>
              <p>
                He is the visionary who was instrumental in establishing Yoga and Nature Cure Hospital under Shantivana Trust in the year 1987 with the view of spreading the message to the common man that human body has the capacity to provide cure for its own ailments through various drugless therapies.
              </p>
              <p>
                The management also runs other charitable hospitals, colleges, schools and provides free education for the deserving.
              </p>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start space-x-2 mt-8 opacity-50">
              <div className="h-[1px] w-12 bg-gray-400"></div>
              <i className="fas fa-spa text-xs text-accent"></i>
              <div className="h-[1px] w-12 bg-gray-400"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;