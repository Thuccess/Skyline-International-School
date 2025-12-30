
// Fix: Added React import to provide the React namespace for React.ReactNode
import React from 'react';

export interface NavItem {
  label: string;
  path: string;
}

export interface CardProps {
  title: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
}