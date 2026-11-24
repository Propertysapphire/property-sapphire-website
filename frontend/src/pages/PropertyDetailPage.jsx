import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  ShieldCheck,
  ArrowLeft,
  Check,
  Share2,
  Calendar,
  Sparkles,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import LuxuryDivider from '../components/common/LuxuryDivider';
import StatusBadge from '../components/common/StatusBadge';
import PropertyCard from '../components/cards/PropertyCard';
import { useModalContext } from '../context/ModalContext';
import { useToast } from '../context/ToastContext';
import PROPERTY_DATA from '../services/propertyData';

export const PropertyDetailPage = () => {
  const { id } = useParams();
  const { openEnquiryModal } = useModalContext();
  const { showToast } = useToast();

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Combine all categories into one unified lookup
  const allProperties = useMemo(() => {
    return [
      ...(PROPERTY_DATA?.flats || []),
      ...(PROPERTY_DATA?.villas || []),
      ...(PROPERTY_DATA?.commercial || []),
      ...(PROPERTY_DATA?.plots || []),
    ];
  }, []);

  // Dynamically find property by ID
  const property = useMemo(() => {
    return allProperties.find((p) => p.id === id);
  }, [allProperties, id]);

  // Find matching builder data
  const builderData = useMemo(() => {
    if (!property?.builder) return null;
    return (
      PROPERTY_DATA?.builders?.find(
        (b) =>
          b.name.toLowerCase() === property.builder.toLowerCase() ||
          b.shortName.toLowerCase() === property.builder.toLowerCase() ||
          property.builder.toLowerCase().includes(b.shortName.toLowerCase())
      ) || null
    );
  }, [property]);

  // Find 3 Related properties in same category (or same city), excluding current
  const relatedProperties = useMemo(() => {
    if (!property) return [];
    const sameCategory = allProperties.filter(
      (p) => p.category === property.category && p.id !== property.id
    );
    if (sameCategory.length >= 3) {
      return sameCategory.slice(0, 3);
    }
    const otherProperties = allProperties.filter((p) => p.id !== property.id);
    return otherProperties.slice(0, 3);
  }, [allProperties, property]);

  if (!property) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center bg-slate-50">
        <Layers className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-[#102B50] font-heading mb-2">
          Property Not Found
        </h2>
        <p className="text-xs text-slate-500 mb-6 max-w-md mx-auto">
          The requested property identifier ({id}) was not found in our verified luxury catalog.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#102B50] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#174A85] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    );
  }

  const categoryRoute =
    property.category === 'Villas'
      ? '/villas'
      : property.category === 'Office Space' || property.category === 'Commercial'
      ? '/commercial'
      : property.category === 'Plots'
      ? '/plots'
      : '/flats';

  const categoryName =
    property.category === 'Villas'
      ? 'Luxury Villas'
      : property.category === 'Office Space' || property.category === 'Commercial'
      ? 'Commercial Spaces'
      : property.category === 'Plots'
      ? 'Plotted Lands'
      : 'Residential Flats';

  const images = property.images || [];

  const handlePrevPhoto = () => {
    setActivePhotoIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextPhoto = () => {
    setActivePhotoIdx((prev) => (prev + 1) % images.length);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${property.name} | Property Sapphire`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Property link copied to clipboard.', 'success');
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      {/* Top Luxury Banner */}
      <section className="bg-gradient-to-r from-[#102B50] via-[#174A85] to-[#102B50] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-4 flex-wrap">
            <Link to="/" className="hover:text-[#C6A15B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to={categoryRoute} className="hover:text-[#C6A15B] transition-colors">
              {categoryName}
            </Link>
            <span>/</span>
            <span className="text-[#C6A15B] font-bold">{property.name}</span>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                  {property.builder}
                </span>
                <StatusBadge status={property.status} statusType={property.statusType} />
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
                {property.name}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5 mt-2">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleShare}
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Share Property Link"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <div className="text-right">
                <span className="text-[11px] uppercase text-slate-300 font-bold block">
                  Price Guide
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#FFE4A0]">
                  {property.startingPrice || property.priceRange || property.priceLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200">
          {/* ======================================================== */}
          {/* 1. LARGE PROPERTY IMAGE GALLERY                          */}
          {/* ======================================================== */}
          <div className="mb-10">
            {/* Main Large Photo */}
            <div className="relative h-80 sm:h-[460px] rounded-2xl overflow-hidden bg-slate-900 shadow-inner group mb-3">
              <img
                src={images[activePhotoIdx] || images[0]}
                alt={`${property.name} Showcase Photo ${activePhotoIdx + 1}`}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-full object-cover transition-all duration-500"
              />

              {/* Prev / Next Chevrons on Main Image */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Previous Photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white backdrop-blur-sm flex items-center justify-center hover:bg-[#C6A15B] hover:text-[#102B50] transition-all cursor-pointer opacity-80 hover:opacity-100"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Next Photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white backdrop-blur-sm flex items-center justify-center hover:bg-[#C6A15B] hover:text-[#102B50] transition-all cursor-pointer opacity-80 hover:opacity-100"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Counter Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs font-semibold text-white">
                Photo {activePhotoIdx + 1} of {images.length}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activePhotoIdx
                        ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/30 scale-[0.98]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ======================================================== */}
          {/* 2. SPECS & DETAILS (8 Cols) vs ACTION DECK (4 Cols)     */}
          {/* ======================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Content (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Description */}
              <div>
                <h2 className="text-xl font-bold text-[#102B50] font-heading mb-3">
                  Property Description & Architecture
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {property.description}
                </p>
              </div>

              {/* Key Specifications Table/Grid */}
              <div>
                <h3 className="text-base font-bold text-[#102B50] font-heading mb-3">
                  Key Specifications & Dimensions
                </h3>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-6">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                      Property Category
                    </span>
                    <span className="text-xs font-bold text-[#174A85]">
                      {property.category}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                      Possession Status
                    </span>
                    <span className="text-xs font-bold text-[#102B50]">
                      {property.status} ({property.possession || 'Immediate / Ongoing'})
                    </span>
                  </div>

                  {property.reraId && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        RERA Registration ID
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-700">
                        {property.reraId}
                      </span>
                    </div>
                  )}

                  {property.configurations && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Configurations
                      </span>
                      <span className="text-xs font-bold text-[#102B50]">
                        {property.configurations.join(', ')}
                      </span>
                    </div>
                  )}

                  {property.area && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Super Built-Up Area
                      </span>
                      <span className="text-xs font-bold text-slate-700">{property.area}</span>
                    </div>
                  )}

                  {property.plotArea && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Plot Area
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        {property.plotArea}
                      </span>
                    </div>
                  )}

                  {property.builtUpArea && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Built-Up Footprint
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        {property.builtUpArea}
                      </span>
                    </div>
                  )}

                  {property.availableArea && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Available Floor Area
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        {property.availableArea}
                      </span>
                    </div>
                  )}

                  {property.parking && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Parking Facilities
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        {property.parking}
                      </span>
                    </div>
                  )}

                  {property.availableSizes && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Available Sizes
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        {property.availableSizes}
                      </span>
                    </div>
                  )}

                  {property.approvals && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">
                        Statutory Approvals
                      </span>
                      <span className="text-xs font-bold text-emerald-700">
                        {property.approvals}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Developer Information Section */}
              {builderData && (
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#174A85]">
                      Developer Profile & Background
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                      {builderData.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#102B50] font-heading mb-1">
                    {builderData.name} (Est. {builderData.established})
                  </h3>
                  <p className="text-xs text-[#C6A15B] font-semibold italic mb-2">
                    "{builderData.tagline}"
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    Headquartered in {builderData.headquarters}, renowned for landmark projects including{' '}
                    <span className="font-semibold text-[#102B50]">{builderData.notableProjects}</span>.
                  </p>
                </div>
              )}

              {/* Amenities & Lifestyle Highlights */}
              {(property.amenities || property.facilities) && (
                <div>
                  <h3 className="text-base font-bold text-[#102B50] font-heading mb-3">
                    Curated Amenities & Lifestyle Features
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {(property.amenities || property.facilities).map((am, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-amber-50/50 border border-amber-200/50 text-xs font-semibold text-slate-800 flex items-center gap-2.5"
                      >
                        <Check className="w-4 h-4 text-[#C6A15B] shrink-0" />
                        <span>{am}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Action Deck (Sticky 4 Cols) */}
            <div className="lg:col-span-4 bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200 sticky top-28 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#174A85] block mb-1">
                  Confidential Advisory Deck
                </span>
                <h3 className="text-xl font-bold text-[#102B50] font-heading mb-2">
                  Request Official Pricing
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Receive verified floor plans, payment schedules, statutory compliance dossiers, and preferential booking terms.
                </p>
              </div>

              {/* Quick Summary Pill */}
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Developer:</span>
                  <span className="font-bold text-[#102B50]">{property.builder}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location:</span>
                  <span className="font-bold text-[#102B50] truncate max-w-[160px]">
                    {property.location}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Pricing:</span>
                  <span className="font-bold text-[#C6A15B]">
                    {property.startingPrice || property.priceRange || property.priceLabel}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <button
                type="button"
                onClick={() =>
                  openEnquiryModal(property.name, property.category || 'Flats')
                }
                className="enquiry-pulse-btn w-full py-4 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-lg flex items-center justify-center gap-2"
              >
                <span>Get Best Price Sheet</span>
                <Sparkles className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  openEnquiryModal(
                    `Site Visit - ${property.name}`,
                    property.category || 'Flats'
                  )
                }
                className="w-full py-3 rounded-xl border border-slate-300 hover:bg-white text-slate-700 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#102B50]" />
                <span>Schedule Site Visit</span>
              </button>

              {/* Direct WhatsApp and Call Links */}
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <a
                  href={`https://wa.me/919880012345?text=${encodeURIComponent(
                    `Hello Property Sapphire, I would like to request details for ${property.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+918049207000"
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#102B50]" />
                  <span>Call: +91 80 4920 7000</span>
                </a>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400 text-center justify-center pt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Strictly confidential. No spam guarantee.</span>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. RELATED PROPERTIES SECTION                            */}
        {/* ======================================================== */}
        {relatedProperties.length > 0 && (
          <div className="mt-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C6A15B] mb-1 block">
                Similar Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102B50] font-heading">
                RELATED PROPERTIES
              </h2>
              <LuxuryDivider />
              <p className="text-xs sm:text-sm text-slate-500">
                Explore comparable luxury real estate developments matching this tier.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProperties.map((rel) => (
                <PropertyCard key={rel.id} property={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetailPage;
