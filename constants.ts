import { TeamMember, Service, Testimonial } from './types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Pooja G",
    role: "Medical Officer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7K-ViZVRllwLukiJ22_odL0_E-tLqO_ThpeLO-c1aXxbb5Hs-kdf8B4SFz4t-vH42XE3cNtvCDlCA4vvrtiRRiaKcpVlh1dqdiw2_aFdmvaZ_YvcOHQ1XSKu_iVclw29y7qKKlHkGx908iFZcD9tkD3hblQbZnCiLaXaDRFBW0-SKT83_n9meYzg7OHSozmbY7mFmVh0uwusVsz976VCEGto-R_zLobZ3GqlLEC3GjTKCS-59I7pVbnWkEZMfZk3fAyKFpMWA7uk"
  },
  {
    id: 2,
    name: "Dr. Anjali E",
    role: "Medical Officer",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwbAAWebEQfo4IxANUlrArsTWRqx2YuIMVFngKA0fJ30H5cLTGTa87lesVlW1YZOsAqa1polhTg7vl_7V3rK8__QJRerDJdAzjFJWVWmGUt4ojKXXnpwaTx0xPvJ3CGvyQmISXP-LeyL6xE9k0qr1eOzhhlFnKYh0FzoLjQjVPUqKbA6iBf--Re0X2toSktaCoNLPPT2My52QsSVZTjqbixXMKJc6xEeyF975X_1Wcdy0HhpvM0TaYkllut5COeBFU6q5q4v8xj1Y"
  },
  {
    id: 3,
    name: "Chetana M",
    role: "Physiotherapist",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDzofaMcI4P8rVHL3XszX1PZgkpL_BkzngZ9i4S0S0CufdLaqxDIFem_KR5XItrIiWfUlK55uwxrltuHR9_KQEruj6H_nT3BRwtfQiWsaKMT_iBJh4tQkpFtmM5IIk47czZ08ISZ2wQm73YQmcmRGiqPAX4ymvHeLMM9wT-cj3GwdRKWfW8Qa5S5XbpSQOunuOQWTBnHQdyvOhKb2dKEcWmOyIAXDEYd8MobQckMi-F968__xyiGzC9qatGpb6dnqB5MiIEfZ0J3U"
  },
  {
    id: 4,
    name: "Praveen Kumar",
    role: "Manager",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkke9oknkD8qLKBap8zsJ6h9DnyWBX7DwVbVdjif7l8pvGIXUxysVnTazctgIpQIbIUm-PxCdZ-AhszmkMejOUQTPRfidMjKQKjEyfyzLPLpHcHIhrhSvQsSxUOMqqcsD7lHButeWX9hOmYG_ZoF9TEIUZesr3Ag20bu7KLWzZ4GF9CnfDqTwPtkq2iHVetNXoFbs924oQqmqjjFYhzQKousCzH825NY9fxHRbgGyPo_xKVSLs0dGUZjoRdYnE5Gsxy6LqHCTOoLw"
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Acupuncture Therapy",
    subtitle: "Restoring Balance, Relieving Pain",
    description: "Experience the power of traditional Chinese medicine with our Acupuncture Therapy.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgIMWrGIADYN04fGs4xhVpE80Sxou37nrmFl-q1RCJr1hJ72Ct4LKar73jEN68MlEhjggdjm97OlEq_5xGJe3E3v90jMHFhY5FVCSP5tAZYMlx3MqDFPOK7RNpUDAiQEQMQPhYvBwo5YWskP7XldKiyOqMZcMBl33_zXTKMBWvomtMlT6gN5_Pktzbnvontz14CUH6Zls_iqvQDmSadJnMjqVFPCKT6YBwrjNpTKdrnikfxLH_GGawJl0x1roLUWqRYeePjpa47E4",
    icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaR1Y3kyMBmx8WxS3nTawI29gJ8-wbKXG_Vq476NEY07abFYUe5Fz_JWL8K09M0ZnjZWPb0VqkA0-zfmtOEbqdUSde9uDdWtkWXbQnHdOzR0nGxLjUpwCXiLocvfqjwM0nE2GWUJlBO9HnDo1eCmFXCShrrBfkQzjevKCU8Tu5NQ-BNsvsFCuOaX_vN8ZdYajw6m3nS-HldOnxwiDE1ei96MaJsf08MJGnflEly0u9jv2qlJDKjLWyBlahodUQV9SwbzATlru_vZs"
  },
  {
    id: 2,
    title: "Yoga & Meditation",
    subtitle: "Harmony of Body and Mind",
    description: "Rejuvenate your soul with our expert-led yoga and meditation sessions designed for inner peace.",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaR1Y3kyMBmx8WxS3nTawI29gJ8-wbKXG_Vq476NEY07abFYUe5Fz_JWL8K09M0ZnjZWPb0VqkA0-zfmtOEbqdUSde9uDdWtkWXbQnHdOzR0nGxLjUpwCXiLocvfqjwM0nE2GWUJlBO9HnDo1eCmFXCShrrBfkQzjevKCU8Tu5NQ-BNsvsFCuOaX_vN8ZdYajw6m3nS-HldOnxwiDE1ei96MaJsf08MJGnflEly0u9jv2qlJDKjLWyBlahodUQV9SwbzATlru_vZs"
  },
  {
    id: 3,
    title: "Hydrotherapy",
    subtitle: "Healing through Water",
    description: "Utilizing the physical properties of water for therapeutic purposes to stimulate blood circulation.",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaR1Y3kyMBmx8WxS3nTawI29gJ8-wbKXG_Vq476NEY07abFYUe5Fz_JWL8K09M0ZnjZWPb0VqkA0-zfmtOEbqdUSde9uDdWtkWXbQnHdOzR0nGxLjUpwCXiLocvfqjwM0nE2GWUJlBO9HnDo1eCmFXCShrrBfkQzjevKCU8Tu5NQ-BNsvsFCuOaX_vN8ZdYajw6m3nS-HldOnxwiDE1ei96MaJsf08MJGnflEly0u9jv2qlJDKjLWyBlahodUQV9SwbzATlru_vZs"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "I have taken treatment in this hospital which is situated in good atmosphere. I find that the service rendered by this hospital is the best and the treatment given is excellent.",
    author: "K Ananda Shetty",
    role: "Rtd. Chief Manager, State bank of Mysore"
  },
  {
    id: 2,
    text: "The serenity of Sowkhyavana is unmatched. The staff is incredibly supportive and the natural treatments worked wonders for my chronic back pain.",
    author: "Rajeshwari Rao",
    role: "Professor, Manipal University"
  }
];

export const SOCIAL_LINKS = [
  { icon: "fab fa-facebook-f", href: "#" },
  { icon: "fab fa-youtube", href: "#" },
  { icon: "fab fa-instagram", href: "#" },
  { icon: "fab fa-google", href: "#" },
];