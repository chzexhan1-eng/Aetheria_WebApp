import { Property, User, Inquiry } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-seller-1',
    email: 'elena@aetheria.realestate',
    fullName: 'Elena Vance',
    role: 'SELLER',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-agent-1',
    email: 'marcus@skyline.io',
    fullName: 'Marcus Sterling',
    role: 'AGENT',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-buyer-1',
    email: 'alex.buyer@gmail.com',
    fullName: 'Alex Mercer',
    role: 'BUYER',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    createdAt: new Date().toISOString(),
  }
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'Aether Citadel - Orbital Villa',
    description: 'Hyper-modern cliffside sanctuary featuring zero-gravity cantilevered pools, full smart glass facades, ambient geothermal heating, and panoramic ocean sunrise views.',
    price: 4850000,
    location: 'Malibu Heights, CA',
    bedrooms: 5,
    bathrooms: 6,
    sqft: 7200,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80'
    ],
    modelUrl: '',
    status: 'AVAILABLE',
    sellerId: 'user-seller-1',
    seller: INITIAL_USERS[0],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString(),
    position3D: [0, 0, 0],
    presetColor: '#6366f1'
  },
  {
    id: 'prop-2',
    title: 'Solarium Horizon Penthouse',
    description: 'Glass-wrapped triplex atop Metropolis Tower 88. Includes private heli-pad, automated botanical conservatory, and 360-degree skylight terrace.',
    price: 3200000,
    location: 'Downtown Skydistrict, NY',
    bedrooms: 3,
    bathrooms: 4,
    sqft: 4500,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&auto=format&fit=crop&q=80'
    ],
    modelUrl: '',
    status: 'AVAILABLE',
    sellerId: 'user-agent-1',
    seller: INITIAL_USERS[1],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date().toISOString(),
    position3D: [-6, 2.5, -3],
    presetColor: '#06b6d4'
  },
  {
    id: 'prop-3',
    title: 'Luminary Eco-Estate',
    description: 'Self-sustaining biophilic retreat nestled in pine forests. Solar-kinetic skin, rainwater filtration, and minimalist concrete-and-glass geometry.',
    price: 2150000,
    location: 'Aspen Ridge, CO',
    bedrooms: 4,
    bathrooms: 4,
    sqft: 5100,
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1200&auto=format&fit=crop&q=80'
    ],
    modelUrl: '',
    status: 'AVAILABLE',
    sellerId: 'user-seller-1',
    seller: INITIAL_USERS[0],
    createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
    updatedAt: new Date().toISOString(),
    position3D: [6, -1.5, -4],
    presetColor: '#10b981'
  },
  {
    id: 'prop-4',
    title: 'Obsidian Minimalist Loft',
    description: 'Industrial-futuristic architectural marvel with double-height matte black steel beams, polished obsidian flooring, and custom light installations.',
    price: 1890000,
    location: 'SoHo Design Quarter, NY',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 2800,
    images: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=80'
    ],
    modelUrl: '',
    status: 'PENDING',
    sellerId: 'user-agent-1',
    seller: INITIAL_USERS[1],
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    updatedAt: new Date().toISOString(),
    position3D: [-3.5, -3, 2],
    presetColor: '#f59e0b'
  },
  {
    id: 'prop-5',
    title: 'Vortex Floating Pavilion',
    description: 'Avant-garde architectural concept hovering over reflection pools. Ultra-durable titanium alloy structure with custom smart privacy glass.',
    price: 6500000,
    location: 'Miami Bayfront, FL',
    bedrooms: 6,
    bathrooms: 7,
    sqft: 8900,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&auto=format&fit=crop&q=80'
    ],
    modelUrl: '',
    status: 'AVAILABLE',
    sellerId: 'user-seller-1',
    seller: INITIAL_USERS[0],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
    position3D: [4.5, 3.5, 2.5],
    presetColor: '#f43f5e'
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1',
    message: 'Hello Elena, I am deeply interested in scheduling a private virtual walk-through of the Aether Citadel. Is this available for early next week?',
    buyerId: 'user-buyer-1',
    buyer: INITIAL_USERS[2],
    propertyId: 'prop-1',
    property: INITIAL_PROPERTIES[0],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  }
];
