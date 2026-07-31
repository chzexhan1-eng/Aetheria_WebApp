import React, { useState } from 'react';
import { Property } from '../../types';
import { useAetheriaStore } from '../../lib/store';
import {
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Sparkles,
  MessageSquare,
  User,
  X,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({ property, onClose }) => {
  const { currentUser, addInquiry, showToast } = useAetheriaStore();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryMessage.trim()) return;

    if (!currentUser) {
      showToast('Please sign in to contact the seller.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const newInquiry = {
        id: `inq-${Date.now()}`,
        message: inquiryMessage,
        buyerId: currentUser.id,
        buyer: currentUser,
        propertyId: property.id,
        property: property,
        createdAt: new Date().toISOString(),
      };

      addInquiry(newInquiry);
      setIsSubmitting(false);
      setSentSuccess(true);
      showToast('Inquiry sent successfully to seller!');
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-white/10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-slate-100 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/10 transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Image Gallery & 3D Specs */}
          <div>
            {/* Main Image Carousel */}
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/10 group">
              <img
                src={property.images[currentImageIndex] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'}
                alt={property.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {property.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/60 text-white backdrop-blur-md hover:bg-slate-900 border border-white/10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/60 text-white backdrop-blur-md hover:bg-slate-900 border border-white/10"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Status Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/10 text-xs font-semibold text-cyan-400">
                {property.status}
              </div>
            </div>

            {/* Thumbnails */}
            {property.images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      idx === currentImageIndex ? 'border-indigo-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-slate-950/60 border border-white/5 p-3 rounded-xl text-center">
                <Bed className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">Bedrooms</span>
                <span className="text-sm font-bold text-slate-200">{property.bedrooms} Beds</span>
              </div>
              <div className="bg-slate-950/60 border border-white/5 p-3 rounded-xl text-center">
                <Bath className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">Bathrooms</span>
                <span className="text-sm font-bold text-slate-200">{property.bathrooms} Baths</span>
              </div>
              <div className="bg-slate-950/60 border border-white/5 p-3 rounded-xl text-center">
                <Maximize2 className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <span className="text-xs text-slate-400 block">Square Feet</span>
                <span className="text-sm font-bold text-slate-200">{property.sqft.toLocaleString()} sqft</span>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Description, Seller & Inquiry Form */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{property.location}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{property.title}</h2>
              <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 mb-4">
                ${property.price.toLocaleString()}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {property.description}
              </p>

              {/* Seller Information */}
              {property.seller && (
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-950/60 border border-white/5 mb-6">
                  <img
                    src={property.seller.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={property.seller.fullName}
                    className="w-10 h-10 rounded-full border border-indigo-500/50 object-cover"
                  />
                  <div>
                    <span className="text-xs text-slate-400 block">Listed by</span>
                    <span className="text-sm font-semibold text-slate-200">{property.seller.fullName}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Inquire / Contact Seller Section */}
            <div className="border-t border-white/10 pt-4">
              <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-cyan-400" />
                <span>Direct Seller Inquiry</span>
              </h4>

              {sentSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold">Message Delivered!</p>
                    <p className="text-xs text-emerald-400/80">The seller will review your inquiry in their AETHERIA dashboard.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSendInquiry} className="space-y-3">
                  <textarea
                    rows={3}
                    placeholder={
                      currentUser
                        ? `Hi, I am interested in ${property.title}. Please provide more details or schedule a private tour.`
                        : 'Please sign in to send a direct inquiry to the seller.'
                    }
                    disabled={!currentUser}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50 transition-all resize-none"
                  />
                  <button
                    type="submit"
                    disabled={!currentUser || isSubmitting || !inquiryMessage.trim()}
                    className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 via-cyan-600 to-emerald-500 text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 disabled:opacity-50 transition-all"
                  >
                    {isSubmitting ? 'Sending Message...' : 'Send Inquiry to Seller'}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
