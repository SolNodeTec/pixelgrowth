export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string; // lucide icon name
  badge: string;
  metric: string;
  metricLabel: string;
  colorClass: string; // tailwind gradient or text color
}

export interface Client {
  id: string;
  name: string;
  logoType: 'tech' | 'growth' | 'saas' | 'crypto' | 'ecom' | 'ai';
  industry: string;
}

export interface Metric {
  value: string;
  label: string;
  subtext: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  category: string;
  title: string;
  description: string;
  metrics: { value: string; label: string }[];
  accentColor: string;
  imageAlt: string;
  isFeatured?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  specialty: string;
  linkedin?: string;
  github?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  createdAt: string;
}
