import React from 'react';

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}

export interface PhotoLocation {
  id: string;
  title: string;
  description: string;
  top: string; // CSS percentage
  left: string; // CSS percentage
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  size?: 'normal' | 'large' | 'tall';
  // New fields for detail view
  description?: string;
  year?: string;
  location?: string;
  galleryImages?: string[];
}

export interface CodingProject {
  id: string;
  title: string;
  description: string;
  excerpt?: string;
  tags: string[];
  imageUrl: string;
  publishedAt?: string;
  demoUrl?: string;
  repoUrl?: string;
  body?: any[];
}

export interface GearItem {
  name: string;
  type: string;
  icon?: React.ReactNode;
  iconName?: string;
  imageUrl: string;
}

export interface Photo {
  id: string;
  title: string;
  caption?: string;
  publishedAt?: string;
  imageUrl: string;
}

export interface SearchResult {
  text: string;
  relatedLinks: { title: string; url: string }[];
}

export interface HeroData {
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface IntroData {
  title: string;
  body: any[];
  imageUrl: string;
  gearText?: string;
}

export interface ShopItem {
  _id: string;
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  isLimited?: boolean;
}