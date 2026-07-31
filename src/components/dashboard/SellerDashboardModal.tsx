import React, { useState } from 'react';
import { useAetheriaStore } from '../../lib/store';
import {
  Building2,
  PlusCircle,
  MessageSquare,
  Trash2,
  CheckCircle,
  X,
  Bed,
  Bath,
  Maximize2,
  MapPin,
  DollarSign,
  Box,
  Image as ImageIcon,
  User,
  Mail,
  Clock
} from 'lucide-react';
import { Property, Role } from '../../types';

interface SellerDashboardModalProps {
  onClose: () => void;
}

export const SellerDashboardModal: React.FC<SellerDashboardModalProps> = ({ onClose }) => {
  const { currentUser, properties, addProperty, updateProperty, deleteProperty, inquiries, showToast } = useAetheriaStore();

  const [activeTab, setActiveTab] = useState<'listings' | 'create' | 'inquiries'>('listings');

  // Form State for Create/List Property
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [bedrooms, setBedrooms] = useState('3');
  const [bathrooms, setBathrooms] = useState('3');
  const [sqft, setSqft] = useState('3500');
  const [imageUrl, setImageUrl] = useState('');
  const [modelUrl, setModelUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter seller's own properties
  const myProperties = properties.filter(
    (p) => p.sellerId === currentUser?.id || p.seller?.email === currentUser?.email
  );

  // Filter seller's received inquiries
  const sellerInquiries = inquiries.filter(
    (inq) => inq.property?.sellerId === currentUser?.id || myProperties.some((p) => p.id === inq.propertyId)
  );

  const handleCreateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !location) {
      showToast('Please fill in all required fields.');
      return;
    }

    if (!currentUser) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newProp: Property = {
        id: `prop-${Date.now()}`,
        title,
        description,
        price: parseFloat(price),
        location,
        bedrooms: parseInt(bedrooms),
        bathrooms: parseInt(bathrooms),
        sqft: parseInt(sqft),
        images: [
          imageUrl || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80'
        ],
        modelUrl: modelUrl || undefined,
        status: 'AVAILABLE',
        sellerId: currentUser.id,
        seller: currentUser,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        position3D: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 8],
        presetColor: ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e'][Math.floor(Math.random() * 5)]
      };

      addProperty(newProp);
      setIsSubmitting(false);
      showToast('Property listed successfully on AETHERIA!');
      setActiveTab('listings');

      // Reset form
      setTitle('');
      setDescription('');
      setPrice('');
      setLocation('');
      setImageUrl('');
      setModelUrl('');
    }, 600);
  };

  const handleMarkAsSold = (id: string) => {
    updateProperty(id, { status: 'SOLD' });
    showToast('Property status updated to SOLD.');
  };

  const handleDelete = (id: string) => {
    deleteProperty(id);
    showToast('Property deleted successfully.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[85vh] flex flex-col bg-slate-900 border border-white/10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-slate-100 overflow-hidden">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Seller & Agent Portal</h2>
              <p className="text-xs text-slate-400">Manage listings, add 3D spatial properties & reply to buyer inquiries</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 bg-slate-950/30 px-6 gap-2 pt-3">
          <button
            onClick={() => setActiveTab('listings')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-semibold border-t border-x transition-all ${
              activeTab === 'listings'
                ? 'bg-slate-900 border-white/10 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>My Listings ({myProperties.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-semibold border-t border-x transition-all ${
              activeTab === 'create'
                ? 'bg-slate-900 border-white/10 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>List New Property</span>
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs font-semibold border-t border-x transition-all ${
              activeTab === 'inquiries'
                ? 'bg-slate-900 border-white/10 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Buyer Inquiries ({sellerInquiries.length})</span>
            {sellerInquiries.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            )}
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* 1. MY LISTINGS */}
          {activeTab === 'listings' && (
            <div>
              {myProperties.length === 0 ? (
                <div className="text-center py-16">
                  <Building2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-slate-300">No properties listed yet</h3>
                  <p className="text-xs text-slate-500 mb-4">Start selling by listing your first 3D property visual.</p>
                  <button
                    onClick={() => setActiveTab('create')}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500"
                  >
                    + Add Property
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {myProperties.map((prop) => (
                    <div key={prop.id} className="bg-slate-950/60 border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                      <div>
                        <div className="relative h-36 rounded-xl overflow-hidden mb-3 border border-white/5">
                          <img src={prop.images[0]} alt="" className="w-full h-full object-cover" />
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-[10px] text-cyan-300 font-bold">
                            {prop.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-white text-sm line-clamp-1">{prop.title}</h4>
                        <p className="text-xs text-slate-400 mb-2">{prop.location}</p>
                        <p className="text-base font-extrabold text-emerald-400">${prop.price.toLocaleString()}</p>
                      </div>

                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5">
                        {prop.status !== 'SOLD' && (
                          <button
                            onClick={() => handleMarkAsSold(prop.id)}
                            className="flex-1 py-1.5 rounded-lg bg-emerald-950/50 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center justify-center gap-1 transition-all"
                          >
                            <CheckCircle className="w-3.5 h-3.5" /> Mark SOLD
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(prop.id)}
                          className="p-2 rounded-lg bg-rose-950/40 hover:bg-rose-900 border border-rose-500/30 text-rose-400 transition-all"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. CREATE / LIST NEW PROPERTY FORM */}
          {activeTab === 'create' && (
            <form onSubmit={handleCreateProperty} className="max-w-2xl mx-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Property Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Celestial Horizon Penthouse"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Price ($ USD) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 3500000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location / Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Malibu Heights, CA"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value)}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">SqFt</label>
                  <input
                    type="number"
                    value={sqft}
                    onChange={(e) => setSqft(e.target.value)}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Cover Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">3D Model File URL (.glb / .gltf)</label>
                <input
                  type="url"
                  placeholder="https://example.com/models/villa.glb (Optional - procedural model used if blank)"
                  value={modelUrl}
                  onChange={(e) => setModelUrl(e.target.value)}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Write a compelling architectural description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-400 text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all"
              >
                {isSubmitting ? 'Publishing Spatial Listing...' : 'Publish Listing to AETHERIA Marketplace'}
              </button>
            </form>
          )}

          {/* 3. BUYER INQUIRIES INBOX */}
          {activeTab === 'inquiries' && (
            <div>
              {sellerInquiries.length === 0 ? (
                <div className="text-center py-16">
                  <MessageSquare className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-slate-300">No buyer inquiries received yet</h3>
                  <p className="text-xs text-slate-500">Inquiries sent by interested buyers will appear here in real-time.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sellerInquiries.map((inq) => (
                    <div key={inq.id} className="bg-slate-950/60 border border-white/10 rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={inq.buyer?.avatarUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'}
                            alt=""
                            className="w-10 h-10 rounded-full border border-indigo-400 object-cover"
                          />
                          <div>
                            <h4 className="font-bold text-white text-sm">{inq.buyer?.fullName || 'Interested Buyer'}</h4>
                            <p className="text-xs text-slate-400">{inq.buyer?.email}</p>
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="bg-slate-900 border border-white/5 rounded-xl p-3 mb-3 text-xs text-slate-200">
                        <span className="font-semibold text-indigo-400 block mb-1">
                          Property: {inq.property?.title || 'Listed Property'}
                        </span>
                        <p className="italic">"{inq.message}"</p>
                      </div>

                      <a
                        href={`mailto:${inq.buyer?.email}?subject=RE: Inquiry for ${inq.property?.title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" /> Reply to Buyer via Email
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
