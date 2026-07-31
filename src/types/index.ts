export type Role = 'BUYER' | 'SELLER' | 'AGENT' | 'ADMIN';

export type PropertyStatus = 'AVAILABLE' | 'PENDING' | 'SOLD';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  images: string[];
  modelUrl?: string;
  status: PropertyStatus;
  sellerId: string;
  seller?: {
    id: string;
    fullName: string;
    email: string;
    avatarUrl?: string;
  };
  createdAt: string;
  updatedAt: string;
  // Visual positions in 3D anti-gravity space
  position3D?: [number, number, number];
  presetColor?: string;
}

export interface Inquiry {
  id: string;
  message: string;
  buyerId: string;
  buyer?: {
    id: string;
    fullName: string;
    email: string;
    avatarUrl?: string;
  };
  propertyId: string;
  property?: Property;
  createdAt: string;
}

export type LightingPreset = 'day' | 'golden' | 'night';
