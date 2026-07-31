import React from 'react';
import { Property } from '../../types';
import { useAetheriaStore } from '../../lib/store';
import { Bed, Bath, Maximize2, MapPin, Eye, Sparkles } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  isSelected: boolean;
  onSelect: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, isSelected, onSelect }) => {
  const { themeMode } = useAetheriaStore();
  const isLight = themeMode === 'light';

  return (
    <div
      onClick={onSelect}
      className={`group cursor-pointer rounded-2xl p-4 transition-all duration-300 backdrop-blur-xl border ${
        isLight
          ? isSelected
            ? 'bg-indigo-50/90 border-indigo-500 shadow-xl ring-2 ring-indigo-400'
            : 'bg-white/80 border-slate-200 hover:border-indigo-300 hover:shadow-lg'
          : isSelected
          ? 'bg-indigo-950/40 border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.3)] ring-1 ring-indigo-500'
          : 'bg-slate-900/60 border-white/10 hover:border-cyan-500/50 hover:bg-slate-900/80 hover:shadow-xl'
      }`}
    >
      {/* Property Image Header */}
      <div className={`relative h-48 rounded-xl overflow-hidden mb-4 border ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
        <img
          src={property.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg backdrop-blur-md border text-[11px] font-semibold ${
          isLight
            ? 'bg-white/90 border-slate-200 text-indigo-700'
            : 'bg-slate-950/80 border-white/10 text-cyan-300'
        }`}>
          {property.status}
        </div>

        {/* Floating Price Tag */}
        <div className={`absolute bottom-3 right-3 px-3 py-1 rounded-lg backdrop-blur-md border text-sm font-extrabold ${
          isLight
            ? 'bg-white/90 border-slate-200 text-emerald-600'
            : 'bg-slate-950/90 border-white/10 text-emerald-400'
        }`}>
          ${(property.price / 1000000).toFixed(2)}M
        </div>
      </div>

      {/* Title & Location */}
      <div className="mb-3">
        <div className="flex items-center gap-1.5 text-xs text-indigo-500 font-medium mb-1">
          <MapPin className="w-3.5 h-3.5" />
          <span>{property.location}</span>
        </div>
        <h3 className={`text-base font-bold transition-colors line-clamp-1 ${
          isLight ? 'text-slate-900 group-hover:text-indigo-600' : 'text-slate-100 group-hover:text-cyan-300'
        }`}>
          {property.title}
        </h3>
      </div>

      {/* Specs Grid */}
      <div className={`grid grid-cols-3 gap-2 py-2 border-t text-xs ${
        isLight ? 'border-slate-200 text-slate-600' : 'border-white/5 text-slate-300'
      }`}>
        <div className="flex items-center gap-1">
          <Bed className="w-3.5 h-3.5 text-slate-400" />
          <span>{property.bedrooms} Beds</span>
        </div>
        <div className="flex items-center gap-1">
          <Bath className="w-3.5 h-3.5 text-slate-400" />
          <span>{property.bathrooms} Baths</span>
        </div>
        <div className="flex items-center gap-1">
          <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
          <span>{property.sqft} sqft</span>
        </div>
      </div>

      {/* Card Action */}
      <div className={`mt-3 pt-2 border-t flex items-center justify-between text-xs font-semibold transition-colors ${
        isLight ? 'border-slate-200 text-indigo-600 hover:text-indigo-700' : 'border-white/5 text-cyan-400 hover:text-white'
      }`}>
        <span className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> View Spatial Detail
        </span>
        <Eye className="w-4 h-4" />
      </div>
    </div>
  );
};
