import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import LuxuryDivider from '../components/common/LuxuryDivider';
import PropertySearch from '../components/common/PropertySearch';
import BuildersMarquee from '../components/sections/BuildersMarquee';
import VideoShowcase from '../components/sections/VideoShowcase';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import EnquiryCallout from '../components/sections/EnquiryCallout';
import FlatCard from '../components/cards/FlatCard';
import VillaCard from '../components/cards/VillaCard';
import CommercialCard from '../components/cards/CommercialCard';
import PlotCard from '../components/cards/PlotCard';
import { useModalContext } from '../context/ModalContext';
import PROPERTY_DATA from '../services/propertyData';

export const HomePage = () => {
  const { openEnquiryModal } = useModalContext();

  // Overview subset: 3 featured properties per category
  const featuredFlats = PROPERTY_DATA?.flats?.slice(0, 3) || [];
  const featuredVillas = PROPERTY_DATA?.villas?.slice(0, 3) || [];
  const featuredCommercial = PROPERTY_DATA?.commercial?.slice(0, 3) || [];
  const featuredPlots = PROPERTY_DATA?.plots?.slice(0, 3) || [];

  return (
    <div className="bg-white">
      {/* ======================================================== */}
      {/* 1. LUXURY HERO SECTION WITH SEARCH BAR                   */}
      {/* ======================================================== */}
      <section className="relative min-h-[660px] lg:min-h-[720px] flex items-center justify-center overflow-hidden bg-[#102B50]">
        {/* High-Resolution Luxury Architectural Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="Property Sapphire Luxury Architecture"
            className="w-full h-full object-cover object-center transform scale-105 filter brightness-90"
          />
          {/* Sapphire Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#102B50]/95 via-[#102B50]/80 to-[#174A85]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102B50] via-transparent to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C6A15B] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#C6A15B] animate-pulse" />
            <span>India's Premier Luxury Real Estate Marketplace</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl mx-auto mb-6 font-heading">
            Discover Your Dream Property with{' '}
            <span className="text-gold-gradient">Property Sapphire</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-xl text-slate-200/90 font-light max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
            Explore premium flats, villas, plots and commercial spaces across India's leading real estate destinations.
          </p>

          {/* Two Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <Link
              to="/flats"
              className="px-8 py-3.5 rounded-full bg-[#174A85] hover:bg-[#1f5ea6] text-white font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-xl border border-white/20 flex items-center gap-2"
            >
              <span>Explore Properties</span>
              <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>

            <button
              type="button"
              onClick={() => openEnquiryModal('Hero Enquire Now Consultation', 'Flats')}
              className="enquiry-pulse-btn px-8 py-3.5 rounded-full text-sm font-bold tracking-wide flex items-center gap-2 shadow-xl cursor-pointer"
            >
              <span>Enquire Now</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          {/* Glassmorphic Property Search Bar */}
          <div className="max-w-4xl mx-auto">
            <PropertySearch />
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. TRUSTED BUILDERS MARQUEE                              */}
      {/* ======================================================== */}
      <BuildersMarquee />

      {/* ======================================================== */}
      {/* 3. FEATURED RESIDENTIAL FLATS SECTION                    */}
      {/* ======================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6A15B] mb-2 block">
              Premium Residential Enclaves
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B50] font-heading mb-3">
              FEATURED RESIDENTIAL PROJECTS
            </h2>
            <LuxuryDivider />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Find your ideal home from some of the most promising residential developments.
            </p>
          </div>

          {/* 3 Featured Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredFlats.map((flat) => (
              <FlatCard key={flat.id} flat={flat} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/flats"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-[#102B50] text-[#102B50] hover:bg-[#102B50] hover:text-white font-bold text-xs uppercase tracking-wider transition-all"
            >
              <span>View All 6 Residential Flats</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. FEATURED LUXURY VILLAS SECTION                        */}
      {/* ======================================================== */}
      <section className="py-20 bg-[#F5F7FA] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6A15B] mb-2 block">
              Private Estates & Presidential Residences
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B50] font-heading mb-3">
              EXCLUSIVE LUXURY VILLAS
            </h2>
            <LuxuryDivider />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Experience exceptional living with thoughtfully designed luxury villas and private gardens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredVillas.map((villa) => (
              <VillaCard key={villa.id} villa={villa} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/villas"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#102B50] hover:bg-[#174A85] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Explore All 6 Luxury Villa Estates</span>
              <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. COMMERCIAL PROPERTY HIGHLIGHTS                        */}
      {/* ======================================================== */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#174A85] mb-2 block">
              Corporate Headquarters & Tech Parks
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B50] font-heading mb-3">
              PREMIUM COMMERCIAL & OFFICE SPACES
            </h2>
            <LuxuryDivider />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Find the right commercial property for your business, investment, or expansion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredCommercial.map((c) => (
              <CommercialCard key={c.id} commercial={c} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/commercial"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-[#102B50] text-[#102B50] hover:bg-[#102B50] hover:text-white font-bold text-xs uppercase tracking-wider transition-all"
            >
              <span>Explore All 6 Commercial Campuses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. FEATURED PLOTS & LAND DEVELOPMENTS                    */}
      {/* ======================================================== */}
      <section className="py-20 bg-[#F5F7FA] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2 block">
              Clear-Title Plotted Developments
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B50] font-heading mb-3">
              FIND THE PERFECT PLOT FOR YOUR FUTURE
            </h2>
            <LuxuryDivider />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Curated residential plotted developments with verified statutory approvals and gated infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPlots.map((plot) => (
              <PlotCard key={plot.id} plot={plot} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/plots"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#102B50] hover:bg-[#174A85] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              <span>Explore All 6 Plotted Land Assets</span>
              <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. PROPERTY VIDEO SHOWCASE                               */}
      {/* ======================================================== */}
      <VideoShowcase />

      {/* ======================================================== */}
      {/* 8. CUSTOMER TESTIMONIALS AND REVIEWS                     */}
      {/* ======================================================== */}
      <TestimonialsSection />

      {/* ======================================================== */}
      {/* 9. WHY CHOOSE PROPERTY SAPPHIRE?                         */}
      {/* ======================================================== */}
      <WhyChooseUs />

      {/* ======================================================== */}
      {/* 10. ENQUIRY CALLOUT BANNER                               */}
      {/* ======================================================== */}
      <EnquiryCallout />
    </div>
  );
};

export default HomePage;
