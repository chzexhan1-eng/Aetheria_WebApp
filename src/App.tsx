import React, { useState, useMemo } from 'react';
import { useAetheriaStore } from './lib/store';
import { SpatialCanvas } from './components/3d/SpatialCanvas';
import { Navbar } from './components/ui/Navbar';
import { PropertyCard } from './components/ui/PropertyCard';
import { PropertyDetailModal } from './components/ui/PropertyDetailModal';
import { SellerDashboardModal } from './components/dashboard/SellerDashboardModal';
import { AuthModal } from './components/ui/AuthModal';
import { LandingLoginPage } from './components/ui/LandingLoginPage';
import {
  Box,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Building2,
  Bell,
  X
} from 'lucide-react';

export function App() {
  const {
    properties,
    viewMode,
    selectedPropertyId,
    setSelectedPropertyId,
    searchQuery,
    locationFilter,
    priceRange,
    minBedrooms,
    toastMessage,
    clearToast,
    currentUser,
    themeMode,
  } = useAetheriaStore();

  const [hasLaunchedApp, setHasLaunchedApp] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);
  const [showDashboardModal, setShowDashboardModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const isLight = themeMode === 'light';

  // Filter properties based on active search criteria
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation =
        !locationFilter || p.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      const matchesBeds = p.bedrooms >= minBedrooms;

      return matchesSearch && matchesLocation && matchesPrice && matchesBeds;
    });
  }, [properties, searchQuery, locationFilter, priceRange, minBedrooms]);

  const selectedProperty = useMemo(() => {
    return properties.find((p) => p.id === selectedPropertyId) || null;
  }, [properties, selectedPropertyId]);

  if (!hasLaunchedApp || !currentUser) {
    return <LandingLoginPage onLoginSuccess={() => setHasLaunchedApp(true)} />;
  }

  return (
    <div className={`relative w-screen h-screen overflow-hidden font-sans select-none transition-colors duration-500 ${
      isLight ? 'bg-slate-100 text-slate-900' : 'bg-[#090a0f] text-slate-100'
    }`}>
      
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className={`fixed top-20 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-2xl backdrop-blur-md animate-bounce ${
          isLight ? 'bg-white/90 border-indigo-300 text-slate-900' : 'bg-indigo-950/90 border-indigo-400/50 text-indigo-200'
        }`}>
          <Bell className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button onClick={clearToast} className="text-slate-400 hover:text-rose-500 ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Navbar Header */}
      <Navbar
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onOpenDashboard={() => setShowDashboardModal(true)}
      />

      {/* VIEW MODE 1: 3D SPATIAL WEBGL CANVAS VIEW */}
      {viewMode === '3d' && (
        <div className="relative w-full h-full">
          <SpatialCanvas />

          {/* Left Floating Spatial Sidebar - Property Carousel */}
          <div className="absolute left-6 top-24 bottom-8 w-80 sm:w-96 pointer-events-auto flex flex-col justify-between z-30">
            
            {/* Top Info Banner */}
            <div className={`p-4 rounded-2xl backdrop-blur-xl border shadow-2xl mb-4 ${
              isLight ? 'bg-white/85 border-slate-300 text-slate-800' : 'bg-slate-950/70 border-white/10 text-slate-300'
            }`}>
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span className="font-semibold text-indigo-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Spatial WebGL Canvas
                </span>
                <span>{filteredProperties.length} Properties</span>
              </div>
              <p className="text-xs">
                Rotate & drag to explore 3D architectural nodes. Click any house node to inspect.
              </p>
            </div>

            {/* Selected Property Preview Drawer */}
            {selectedProperty ? (
              <div className={`p-5 rounded-3xl backdrop-blur-xl border shadow-2xl animate-fadeIn ${
                isLight ? 'bg-white/90 border-indigo-300' : 'bg-slate-950/80 border-indigo-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
              }`}>
                <div className={`relative h-44 rounded-2xl overflow-hidden mb-3 border ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                  <img
                    src={selectedProperty.images[0]}
                    alt={selectedProperty.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg backdrop-blur-md border text-[11px] font-semibold ${
                    isLight ? 'bg-white/90 border-slate-200 text-indigo-700' : 'bg-slate-950/80 border-white/10 text-cyan-300'
                  }`}>
                    {selectedProperty.status}
                  </div>
                  <div className={`absolute bottom-3 right-3 px-3 py-1 rounded-lg backdrop-blur-md border text-sm font-extrabold ${
                    isLight ? 'bg-white/90 border-slate-200 text-emerald-600' : 'bg-slate-950/90 border-white/10 text-emerald-400'
                  }`}>
                    ${(selectedProperty.price / 1000000).toFixed(2)}M
                  </div>
                </div>

                <h3 className={`font-bold text-base mb-1 line-clamp-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  {selectedProperty.title}
                </h3>
                <p className="text-xs text-slate-400 mb-3">{selectedProperty.location}</p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowDetailModal(true)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-1"
                  >
                    <span>Full Spatial Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className={`p-4 rounded-2xl backdrop-blur-md border text-center text-xs ${
                isLight ? 'bg-white/70 border-slate-200 text-slate-500' : 'bg-slate-950/60 border-white/5 text-slate-400'
              }`}>
                Click on any floating 3D house node to view property stats.
              </div>
            )}

          </div>

          {/* Right Bottom Quick Switch List */}
          <div className="absolute right-6 bottom-8 max-w-md hidden lg:flex gap-3 overflow-x-auto p-2 pointer-events-auto z-30">
            {filteredProperties.slice(0, 3).map((prop) => (
              <div
                key={prop.id}
                onClick={() => setSelectedPropertyId(prop.id)}
                className={`w-44 p-3 rounded-2xl backdrop-blur-md border cursor-pointer transition-all ${
                  isLight
                    ? selectedPropertyId === prop.id
                      ? 'bg-indigo-50/90 border-indigo-500 shadow-md'
                      : 'bg-white/80 border-slate-200 hover:border-indigo-300'
                    : selectedPropertyId === prop.id
                    ? 'bg-indigo-950/80 border-indigo-500 shadow-lg'
                    : 'bg-slate-950/60 border-white/10 hover:border-cyan-500/40'
                }`}
              >
                <div className="h-20 rounded-xl overflow-hidden mb-2">
                  <img src={prop.images[0]} alt="" className="w-full h-full object-cover" />
                </div>
                <h4 className={`text-xs font-bold line-clamp-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>{prop.title}</h4>
                <p className="text-[10px] text-emerald-500 font-extrabold">${(prop.price / 1000000).toFixed(2)}M</p>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* VIEW MODE 2: RESPONSIVE GRID VIEW */}
      {viewMode === 'grid' && (
        <main className="w-full h-full pt-28 pb-12 px-6 overflow-y-auto pointer-events-auto">
          <div className="max-w-7xl mx-auto">
            
            {/* Grid Header & Statistics */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className={`text-3xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>Marketplace Listings</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Discover luxury spatial real estate direct from peer sellers and certified agents.
                </p>
              </div>
              <div className={`flex items-center gap-2 border px-4 py-2 rounded-xl text-xs ${
                isLight ? 'bg-white border-slate-200 text-slate-700' : 'bg-slate-900 border-white/10 text-slate-300'
              }`}>
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>P2P Direct Verified Smart Contracts</span>
              </div>
            </div>

            {/* Grid Items */}
            {filteredProperties.length === 0 ? (
              <div className={`text-center py-24 border rounded-3xl ${isLight ? 'bg-white border-slate-200' : 'bg-slate-900/40 border-white/5'}`}>
                <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-slate-500">No properties found</h3>
                <p className="text-xs text-slate-400 mt-1">Try adjusting your search criteria or price filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isSelected={selectedPropertyId === property.id}
                    onSelect={() => {
                      setSelectedPropertyId(property.id);
                      setShowDetailModal(true);
                    }}
                  />
                ))}
              </div>
            )}

          </div>
        </main>
      )}

      {/* Property Detail Modal */}
      {showDetailModal && selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setShowDetailModal(false)}
        />
      )}

      {/* Seller Dashboard Modal */}
      {showDashboardModal && (
        <SellerDashboardModal onClose={() => setShowDashboardModal(false)} />
      )}

      {/* Auth Modal */}
      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          onClose={() => setAuthModalMode(null)}
        />
      )}

    </div>
  );
}

export default App;
