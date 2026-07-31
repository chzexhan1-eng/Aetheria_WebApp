import { create } from 'zustand';
import { Property, User, Inquiry, LightingPreset } from '../types';
import { INITIAL_PROPERTIES, INITIAL_USERS, INITIAL_INQUIRIES } from '../mock/seedData';

export type ThemeMode = 'dark' | 'light';

interface AetheriaState {
  // Theme Mode
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;

  // Auth state
  currentUser: User | null;
  token: string | null;
  setCurrentUser: (user: User | null, token?: string | null) => void;
  logout: () => void;

  // View state & 3D canvas options
  viewMode: '3d' | 'grid';
  setViewMode: (mode: '3d' | 'grid') => void;
  lightingPreset: LightingPreset;
  setLightingPreset: (preset: LightingPreset) => void;
  selectedPropertyId: string | null;
  setSelectedPropertyId: (id: string | null) => void;
  hoveredPropertyId: string | null;
  setHoveredPropertyId: (id: string | null) => void;

  // Filter state
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  locationFilter: string;
  setLocationFilter: (location: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  minBedrooms: number;
  setMinBedrooms: (beds: number) => void;

  // Properties data
  properties: Property[];
  setProperties: (props: Property[]) => void;
  addProperty: (property: Property) => void;
  updateProperty: (id: string, updated: Partial<Property>) => void;
  deleteProperty: (id: string) => void;

  // Inquiries data
  inquiries: Inquiry[];
  addInquiry: (inquiry: Inquiry) => void;

  // Notification Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export const useAetheriaStore = create<AetheriaState>((set) => ({
  themeMode: 'dark',
  setThemeMode: (themeMode) => set({ themeMode }),
  toggleThemeMode: () =>
    set((state) => ({
      themeMode: state.themeMode === 'dark' ? 'light' : 'dark',
      lightingPreset: state.themeMode === 'dark' ? 'day' : 'golden',
    })),

  // Default user or null
  currentUser: INITIAL_USERS[0], 
  token: 'mock-jwt-token-seller-elena',
  setCurrentUser: (user, token = null) => set({ currentUser: user, token }),
  logout: () => set({ currentUser: null, token: null }),

  viewMode: '3d',
  setViewMode: (viewMode) => set({ viewMode }),
  lightingPreset: 'golden',
  setLightingPreset: (lightingPreset) => set({ lightingPreset }),
  selectedPropertyId: 'prop-1',
  setSelectedPropertyId: (selectedPropertyId) => set({ selectedPropertyId }),
  hoveredPropertyId: null,
  setHoveredPropertyId: (hoveredPropertyId) => set({ hoveredPropertyId }),

  searchQuery: '',
  setSearchQuery: (searchQuery) => set({ setSearchQuery: searchQuery }),
  locationFilter: '',
  setLocationFilter: (locationFilter) => set({ setLocationFilter: locationFilter }),
  priceRange: [0, 10000000],
  setPriceRange: (priceRange) => set({ priceRange }),
  minBedrooms: 0,
  setMinBedrooms: (minBedrooms) => set({ minBedrooms }),

  properties: INITIAL_PROPERTIES,
  setProperties: (properties) => set({ properties }),
  addProperty: (property) => set((state) => ({ properties: [property, ...state.properties] })),
  updateProperty: (id, updated) =>
    set((state) => ({
      properties: state.properties.map((p) => (p.id === id ? { ...p, ...updated, updatedAt: new Date().toISOString() } : p)),
    })),
  deleteProperty: (id) => set((state) => ({ properties: state.properties.filter((p) => p.id !== id) })),

  inquiries: INITIAL_INQUIRIES,
  addInquiry: (inquiry) => set((state) => ({ inquiries: [inquiry, ...state.inquiries] })),

  toastMessage: null,
  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => set({ toastMessage: null }), 4000);
  },
  clearToast: () => set({ toastMessage: null }),
}));
