
import React from 'react';
import { Home, Info, BookOpen, UserPlus, Users, Newspaper, Phone } from 'lucide-react';
import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academics', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Student Life', path: '/student-life' },
  { label: 'News & Events', path: '/news' },
  { label: 'Contact', path: '/contact' },
];

export const SCHOOL_INFO = {
  name: "Skyline International School",
  motto: "Learn. Grow. Soar",
  location: "Bweyale Town, Kiryandongo District, Uganda",
  email: "skylineinteschool@gmail.com",
  phones: ["+256 785 856 493", "+256 788 247 765"],
  whatsapp: "256785856493", // Formatted for wa.me
  enrollmentYear: "2026/2027"
};

export const CORE_VALUES = [
  "Excellence",
  "Integrity",
  "Respect",
  "Creativity",
  "Growth Mindset",
  "Collaboration",
  "Leadership",
  "Compassion"
];

/**
 * Utility to generate WhatsApp links
 */
export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${SCHOOL_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
};
