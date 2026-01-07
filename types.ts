export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
}