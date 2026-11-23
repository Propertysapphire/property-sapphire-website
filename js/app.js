/**
 * PROPERTY SAPPHIRE - MASTER APPLICATION CONTROLLER
 * Handles interactive carousels, responsive navigation, search filters,
 * enquiry modal with lead storage, admin management portal, and video showcase.
 */

(function () {
  'use strict';

  // --- STATE MANAGEMENT ---
  const state = {
    selectedCategory: 'all',
    activeModalProperty: null,
    activeModalCategory: 'Flats',
    testimonialIndex: 0,
    testimonialTimer: null,
    leads: [],
    cardCarousels: {}, // stores current image index per card id
    enquiryPopupTimer: null
  };

  const STORAGE_KEY = 'PS_LEADS_DATABASE';

  // --- INITIALIZATION ---
  document.addEventListener('DOMContentLoaded', () => {
    initLeadsDatabase();
    initHeaderScroll();
    initMobileMenu();
    initBuildersMarquee();
    renderAllPropertySections();
    initHeroSearch();
    initVideoShowcase();
    initTestimonialCarousel();
    initEnquiryModal();
    initRecurringEnquiryPopup();
    initAdminPortal();
    initKeyboardShortcuts();
    updateLeadBadges();
  });

  // ==========================================
  // 1. HEADER & NAVIGATION
  // ==========================================
  function initHeaderScroll() {
    const header = document.getElementById('main-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Smooth scroll for nav anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;
        
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const headerOffset = 80;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Close mobile menu if open
          const mobileMenu = document.getElementById('mobile-drawer');
          if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            toggleMobileMenu(false);
          }
        }
      });
    });
  }

  function initMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburger-toggle');
    const closeBtn = document.getElementById('mobile-close-btn');
    const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', () => toggleMobileMenu(true));
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => toggleMobileMenu(false));
    }
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', () => toggleMobileMenu(false));
    }
  }

  function toggleMobileMenu(open) {
    const drawer = document.getElementById('mobile-drawer');
    const drawerBackdrop = document.getElementById('mobile-drawer-backdrop');
    if (!drawer) return;

    if (open) {
      drawer.classList.remove('translate-x-full');
      if (drawerBackdrop) drawerBackdrop.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    } else {
      drawer.classList.add('translate-x-full');
      if (drawerBackdrop) drawerBackdrop.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  // ==========================================
  // 2. HERO SECTION SEARCH
  // ==========================================
  function initHeroSearch() {
    const searchBtn = document.getElementById('hero-search-btn');
    const typeSelect = document.getElementById('hero-property-type');
    const locationSelect = document.getElementById('hero-location');
    const budgetSelect = document.getElementById('hero-budget');

    if (!searchBtn) return;

    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const type = typeSelect ? typeSelect.value : 'all';
      const location = locationSelect ? locationSelect.value : 'all';
      const budget = budgetSelect ? budgetSelect.value : 'all';

      executeSearchFilter(type, location, budget);
    });
  }

  function executeSearchFilter(type, location, budget) {
    let targetSectionId = '#flats-section';
    if (type === 'Flats') targetSectionId = '#flats-section';
    else if (type === 'Villas') targetSectionId = '#villas-section';
    else if (type === 'Office Space') targetSectionId = '#office-section';
    else if (type === 'Plots') targetSectionId = '#plots-section';

    const targetEl = document.querySelector(targetSectionId);
    if (targetEl) {
      const headerOffset = 90;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

    showToast(`Showing verified ${type === 'all' ? 'properties' : type} in ${location === 'all' ? 'all destinations' : location}`, 'info');
  }

  // ==========================================
  // 3. TRUSTED BUILDERS CONTINUOUS MARQUEE
  // ==========================================
  function initBuildersMarquee() {
    const track = document.getElementById('builders-marquee-track');
    if (!track || !window.PROPERTY_DATA || !window.PROPERTY_DATA.builders) return;

    const builders = window.PROPERTY_DATA.builders;
    
    // Create builder card element
    const createBuilderBadge = (b) => `
      <div class="inline-flex items-center gap-3.5 px-6 py-3.5 mx-3 bg-white border border-slate-200/90 rounded-xl shadow-sm hover:shadow-md hover:border-[#C6A15B]/70 transition-all cursor-pointer group whitespace-nowrap">
        <div class="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm tracking-wider text-white shadow-sm transition-transform group-hover:scale-105" style="background: linear-gradient(135deg, ${b.color}, #174A85);">
          ${b.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>
        <div class="text-left">
          <div class="font-bold text-sm text-[#102B50] group-hover:text-[#174A85] flex items-center gap-1.5">
            <span>${b.name}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">Est. ${b.established}</span>
          </div>
          <div class="text-xs text-slate-400 group-hover:text-[#C6A15B] font-medium transition-colors">
            ${b.badge}
          </div>
        </div>
      </div>
    `;

    // Render original + clone for continuous loop
    const originalHtml = builders.map(b => createBuilderBadge(b)).join('');
    track.innerHTML = originalHtml + originalHtml; // duplicate once for infinite scroll
  }

  // ==========================================
  // 4. PROPERTY SECTIONS & CAROUSEL RENDERING
  // ==========================================
  function renderAllPropertySections() {
    renderFlats();
    renderVillas();
    renderCommercial();
    renderPlots();
  }

  // Helper: Card Image Gallery HTML with Prev/Next and Dots
  function buildImageCarouselHTML(cardId, images, projectName) {
    state.cardCarousels[cardId] = 0; // default active image index

    const imagesHtml = images.map((imgUrl, idx) => `
      <img src="${imgUrl}" alt="${projectName} - Image ${idx + 1}" 
           class="card-carousel-img card-img-${cardId} absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${idx === 0 ? 'opacity-100 active' : 'opacity-0 pointer-events-none'}" 
           loading="lazy" data-index="${idx}" />
    `).join('');

    const dotsHtml = images.map((_, idx) => `
      <span class="carousel-dot dot-${cardId} ${idx === 0 ? 'active' : ''}" data-card="${cardId}" data-index="${idx}"></span>
    `).join('');

    return `
      <div class="relative w-full h-64 overflow-hidden rounded-t-2xl bg-slate-800" id="carousel-${cardId}">
        ${imagesHtml}
        
        <!-- Gradient overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none"></div>

        <!-- Navigation Arrows -->
        <button type="button" class="carousel-nav-btn absolute left-2 top-1/2 -translate-y-1/2 z-10 prev-btn" 
                onclick="window.app.navigateCardImage('${cardId}', -1, event)" aria-label="Previous Image">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <button type="button" class="carousel-nav-btn absolute right-2 top-1/2 -translate-y-1/2 z-10 next-btn" 
                onclick="window.app.navigateCardImage('${cardId}', 1, event)" aria-label="Next Image">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
        </button>

        <!-- Dots Indicator -->
        <div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm">
          ${dotsHtml}
        </div>

        <!-- Photo Counter Badge -->
        <div class="absolute top-3 right-3 z-10 px-2 py-0.5 rounded bg-black/50 backdrop-blur-sm text-[11px] font-semibold text-white/90 flex items-center gap-1">
          <svg class="w-3 h-3 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          <span id="counter-${cardId}">1</span>/${images.length}
        </div>
      </div>
    `;
  }

  // --- RENDER RESIDENTIAL FLATS ---
  function renderFlats() {
    const container = document.getElementById('flats-grid');
    if (!container || !window.PROPERTY_DATA || !window.PROPERTY_DATA.flats) return;

    container.innerHTML = window.PROPERTY_DATA.flats.map(item => {
      const statusClass = item.statusType === 'ready' ? 'status-badge-ready' : (item.statusType === 'new' ? 'status-badge-new' : 'status-badge-ongoing');
      return `
        <div class="property-card rounded-2xl overflow-hidden flex flex-col h-full bg-white group">
          ${buildImageCarouselHTML(item.id, item.images, item.name)}
          
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <!-- Builder & Status Header -->
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-bold text-[#174A85] tracking-wider uppercase">${item.builder}</span>
                <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold ${statusClass}">${item.status}</span>
              </div>

              <!-- Project Title -->
              <h3 class="text-xl font-bold text-[#102B50] group-hover:text-[#174A85] transition-colors mb-1.5 font-heading-display">
                ${item.name}
              </h3>

              <!-- Location -->
              <p class="text-sm text-slate-500 flex items-center gap-1.5 mb-3">
                <svg class="w-4 h-4 text-[#C6A15B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>${item.location}</span>
              </p>

              <!-- Configurations -->
              <div class="flex flex-wrap gap-1.5 mb-3">
                ${item.configurations.map(cfg => `<span class="text-xs px-2.5 py-1 rounded-md bg-[#F5F7FA] text-[#202A35] font-semibold border border-slate-200/80">${cfg}</span>`).join('')}
                <span class="text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 font-semibold border border-blue-100">${item.area}</span>
              </div>

              <!-- Short Description -->
              <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                ${item.description}
              </p>

              <!-- Key Amenities Chips -->
              <div class="border-t border-slate-100 pt-3 mb-4">
                <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Key Highlights</div>
                <div class="flex flex-wrap gap-1.5">
                  ${item.amenities.slice(0, 3).map(a => `
                    <span class="text-[11px] px-2 py-0.5 rounded bg-amber-50/70 text-amber-900 border border-amber-200/60 flex items-center gap-1">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#C6A15B]"></span>${a}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Price & Best Price CTA -->
            <div class="border-t border-slate-100 pt-4 mt-2 flex items-center justify-between">
              <div>
                <span class="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">Starting Price</span>
                <span class="text-lg font-extrabold text-[#102B50]">${item.startingPrice}</span>
              </div>
              <button type="button" 
                      onclick="window.app.openEnquiryForProperty('${escapeString(item.name)}', 'Flats')"
                      class="px-4 py-2.5 rounded-lg bg-[#102B50] hover:bg-[#174A85] text-white text-xs font-bold tracking-wide transition-all shadow hover:shadow-md flex items-center gap-1.5 group/btn">
                <span>Get Best Price</span>
                <svg class="w-3.5 h-3.5 text-[#C6A15B] transition-transform group-hover/btn:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- RENDER VILLAS ---
  function renderVillas() {
    const container = document.getElementById('villas-grid');
    if (!container || !window.PROPERTY_DATA || !window.PROPERTY_DATA.villas) return;

    container.innerHTML = window.PROPERTY_DATA.villas.map(item => {
      const statusClass = item.statusType === 'ready' ? 'status-badge-ready' : 'status-badge-ongoing';
      return `
        <div class="property-card rounded-2xl overflow-hidden flex flex-col h-full bg-white group">
          ${buildImageCarouselHTML(item.id, item.images, item.name)}
          
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-bold text-[#174A85] tracking-wider uppercase">${item.builder}</span>
                <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold ${statusClass}">${item.status}</span>
              </div>

              <h3 class="text-xl font-bold text-[#102B50] group-hover:text-[#174A85] transition-colors mb-1.5 font-heading-display">
                ${item.name}
              </h3>

              <p class="text-sm text-slate-500 flex items-center gap-1.5 mb-3">
                <svg class="w-4 h-4 text-[#C6A15B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>${item.location}</span>
              </p>

              <!-- Plot & Built-up Specs Grid -->
              <div class="grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs mb-3">
                <div>
                  <span class="text-[10px] uppercase font-bold text-slate-400 block">Plot Area</span>
                  <span class="font-bold text-[#102B50]">${item.plotArea}</span>
                </div>
                <div>
                  <span class="text-[10px] uppercase font-bold text-slate-400 block">Built-up Area</span>
                  <span class="font-bold text-[#102B50]">${item.builtUpArea}</span>
                </div>
              </div>

              <div class="flex flex-wrap gap-1.5 mb-3">
                ${item.configurations.map(c => `<span class="text-xs px-2.5 py-1 rounded-md bg-[#FDF8ED] text-[#947132] font-semibold border border-[#E5C378]/50">${c}</span>`).join('')}
              </div>

              <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                ${item.description}
              </p>

              <!-- Facilities list -->
              <div class="border-t border-slate-100 pt-3 mb-4">
                <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Luxury Amenities</div>
                <div class="flex flex-wrap gap-1.5">
                  ${item.facilities.slice(0, 3).map(f => `
                    <span class="text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200/60 flex items-center gap-1">
                      <svg class="w-2.5 h-2.5 text-emerald-600" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3"/></svg>
                      ${f}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-4 mt-2 flex items-center justify-between">
              <div>
                <span class="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">Price Range</span>
                <span class="text-sm font-extrabold text-[#102B50]">${item.priceRange}</span>
              </div>
              <button type="button" 
                      onclick="window.app.openEnquiryForProperty('${escapeString(item.name)}', 'Villas')"
                      class="px-4 py-2.5 rounded-lg bg-[#C6A15B] hover:bg-[#b08d48] text-[#102B50] text-xs font-bold tracking-wide transition-all shadow hover:shadow-md flex items-center gap-1.5">
                <span>Get Best Price</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- RENDER COMMERCIAL & OFFICE SPACES ---
  function renderCommercial() {
    const container = document.getElementById('commercial-grid');
    if (!container || !window.PROPERTY_DATA || !window.PROPERTY_DATA.commercial) return;

    container.innerHTML = window.PROPERTY_DATA.commercial.map(item => {
      return `
        <div class="property-card rounded-2xl overflow-hidden flex flex-col h-full bg-white group">
          ${buildImageCarouselHTML(item.id, item.images, item.name)}
          
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-bold text-[#174A85] tracking-wider uppercase">${item.builder}</span>
                <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-blue-50 text-blue-700 border border-blue-200">Grade-A Commercial</span>
              </div>

              <h3 class="text-xl font-bold text-[#102B50] group-hover:text-[#174A85] transition-colors mb-1.5 font-heading-display">
                ${item.name}
              </h3>

              <p class="text-sm text-slate-500 flex items-center gap-1.5 mb-3">
                <svg class="w-4 h-4 text-[#C6A15B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>${item.location}</span>
              </p>

              <!-- Space Specs -->
              <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs mb-3 space-y-1">
                <div class="flex justify-between">
                  <span class="text-slate-400 font-medium">Available Floor Area:</span>
                  <span class="font-bold text-[#102B50]">${item.availableArea}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-400 font-medium">Parking Availability:</span>
                  <span class="font-bold text-slate-700 text-right">${item.parking.split(' ')[0]} ${item.parking.split(' ')[1] || ''}</span>
                </div>
              </div>

              <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                ${item.description}
              </p>

              <!-- Key Facilities -->
              <div class="border-t border-slate-100 pt-3 mb-4">
                <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Campus Highlights</div>
                <div class="flex flex-wrap gap-1.5">
                  ${item.facilities.slice(0, 3).map(f => `
                    <span class="text-[11px] px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200/60">
                      ${f}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-4 mt-2 flex items-center justify-between">
              <div>
                <span class="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">Pricing / Lease</span>
                <span class="text-sm font-extrabold text-[#102B50]">${item.priceLabel}</span>
              </div>
              <button type="button" 
                      onclick="window.app.openEnquiryForProperty('${escapeString(item.name)}', 'Office Space')"
                      class="px-4 py-2.5 rounded-lg bg-[#102B50] hover:bg-[#174A85] text-white text-xs font-bold tracking-wide transition-all shadow hover:shadow-md flex items-center gap-1.5">
                <span>Get Best Price</span>
                <svg class="w-3.5 h-3.5 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- RENDER PLOTS & LAND DEVELOPMENTS ---
  function renderPlots() {
    const container = document.getElementById('plots-grid');
    if (!container || !window.PROPERTY_DATA || !window.PROPERTY_DATA.plots) return;

    container.innerHTML = window.PROPERTY_DATA.plots.map(item => {
      return `
        <div class="property-card rounded-2xl overflow-hidden flex flex-col h-full bg-white group">
          ${buildImageCarouselHTML(item.id, item.images, item.name)}
          
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-bold text-[#174A85] tracking-wider uppercase">${item.builder}</span>
                <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold status-badge-ready">${item.status}</span>
              </div>

              <h3 class="text-xl font-bold text-[#102B50] group-hover:text-[#174A85] transition-colors mb-1.5 font-heading-display">
                ${item.name}
              </h3>

              <p class="text-sm text-slate-500 flex items-center gap-1.5 mb-3">
                <svg class="w-4 h-4 text-[#C6A15B] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>${item.location}</span>
              </p>

              <!-- Plot Dimensions & Approvals -->
              <div class="p-2.5 rounded-lg bg-emerald-50/50 border border-emerald-100 text-xs mb-3 space-y-1">
                <div class="flex justify-between items-center">
                  <span class="text-slate-500 font-medium">Available Sizes:</span>
                  <span class="font-bold text-[#102B50]">${item.availableSizes}</span>
                </div>
                <div class="text-[11px] text-emerald-800 font-semibold truncate pt-1 border-t border-emerald-100/60">
                  <span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1"></span>${item.approvals}
                </div>
              </div>

              <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                ${item.description}
              </p>

              <!-- Infrastructure Amenities -->
              <div class="border-t border-slate-100 pt-3 mb-4">
                <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Plotted Infrastructure</div>
                <div class="flex flex-wrap gap-1.5">
                  ${item.amenities.slice(0, 3).map(a => `
                    <span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                      ${a}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="border-t border-slate-100 pt-4 mt-2 flex items-center justify-between">
              <div>
                <span class="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">Starting Price</span>
                <span class="text-base font-extrabold text-[#102B50]">${item.priceLabel}</span>
              </div>
              <button type="button" 
                      onclick="window.app.openEnquiryForProperty('${escapeString(item.name)}', 'Plots')"
                      class="px-4 py-2.5 rounded-lg bg-[#102B50] hover:bg-[#174A85] text-white text-xs font-bold tracking-wide transition-all shadow hover:shadow-md flex items-center gap-1.5">
                <span>Get Best Price</span>
                <svg class="w-3.5 h-3.5 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- CAROUSEL IMAGE CONTROLS ---
  function navigateCardImage(cardId, direction, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const images = document.querySelectorAll(`.card-img-${cardId}`);
    const dots = document.querySelectorAll(`.dot-${cardId}`);
    const counter = document.getElementById(`counter-${cardId}`);
    const total = images.length;
    if (total <= 1) return;

    let currentIndex = state.cardCarousels[cardId] || 0;
    currentIndex = (currentIndex + direction + total) % total;
    state.cardCarousels[cardId] = currentIndex;

    images.forEach((img, idx) => {
      if (idx === currentIndex) {
        img.classList.remove('opacity-0', 'pointer-events-none');
        img.classList.add('opacity-100', 'active');
      } else {
        img.classList.remove('opacity-100', 'active');
        img.classList.add('opacity-0', 'pointer-events-none');
      }
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });

    if (counter) counter.textContent = currentIndex + 1;
  }

  // ==========================================
  // 5. VIDEO SHOWCASE MODAL
  // ==========================================
  function initVideoShowcase() {
    const featuredCard = document.getElementById('featured-video-play');
    const thumbCards = document.querySelectorAll('.video-thumb-trigger');

    if (featuredCard) {
      featuredCard.addEventListener('click', () => {
        const vid = window.PROPERTY_DATA.videos[0];
        openVideoModal(vid);
      });
    }

    thumbCards.forEach(trigger => {
      trigger.addEventListener('click', function () {
        const videoId = this.getAttribute('data-video-id');
        const found = window.PROPERTY_DATA.videos.find(v => v.id === videoId);
        if (found) openVideoModal(found);
      });
    });

    const closeBtn = document.getElementById('close-video-modal');
    const modal = document.getElementById('video-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeVideoModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeVideoModal();
      });
    }
  }

  function openVideoModal(video) {
    const modal = document.getElementById('video-modal');
    const container = document.getElementById('video-player-frame');
    const titleEl = document.getElementById('video-modal-title');
    const descEl = document.getElementById('video-modal-desc');

    if (!modal || !container) return;

    titleEl.textContent = video.title;
    descEl.textContent = video.description;

    // Use responsive embed player
    container.innerHTML = `
      <iframe src="https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1" 
              title="${video.title}" 
              class="w-full h-full rounded-xl"
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowfullscreen>
      </iframe>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const container = document.getElementById('video-player-frame');
    if (!modal) return;

    modal.classList.remove('active');
    if (container) container.innerHTML = '';
    document.body.style.overflow = '';
  }

  // ==========================================
  // 6. TESTIMONIAL CAROUSEL
  // ==========================================
  function initTestimonialCarousel() {
    renderTestimonials();
    setupTestimonialAutoSlide();

    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        rotateTestimonial(-1);
        resetTestimonialTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        rotateTestimonial(1);
        resetTestimonialTimer();
      });
    }
  }

  function renderTestimonials() {
    const track = document.getElementById('testimonial-track');
    const dotsContainer = document.getElementById('testimonial-dots');
    if (!track || !window.PROPERTY_DATA || !window.PROPERTY_DATA.testimonials) return;

    const list = window.PROPERTY_DATA.testimonials;

    track.innerHTML = list.map((item, idx) => `
      <div class="testimonial-card w-full shrink-0 transition-opacity duration-500 ${idx === 0 ? 'block' : 'hidden'}" data-index="${idx}">
        <div class="bg-white rounded-2xl p-8 md:p-10 border border-slate-200/90 shadow-lg relative overflow-hidden">
          <!-- Subtle Gold Watermark Quote Icon -->
          <svg class="absolute -right-4 -bottom-4 w-32 h-32 text-slate-100 pointer-events-none select-none opacity-60" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>

          <!-- Star Rating -->
          <div class="flex items-center gap-1.5 mb-5">
            ${Array(item.rating).fill(0).map(() => `
              <svg class="w-5 h-5 text-[#C6A15B] fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            `).join('')}
            <span class="ml-2 text-xs font-bold text-slate-400">Verified Client Experience</span>
          </div>

          <!-- Review Quote -->
          <blockquote class="text-base md:text-lg text-slate-700 italic leading-relaxed mb-6 font-heading-display">
            "${item.quote}"
          </blockquote>

          <!-- Author Info -->
          <div class="flex items-center gap-4 pt-4 border-t border-slate-100">
            <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-full object-cover border-2 border-[#C6A15B]" />
            <div>
              <div class="font-bold text-[#102B50] text-base">${item.name}</div>
              <div class="text-xs text-slate-500">${item.role}</div>
              <div class="text-xs text-[#174A85] font-semibold mt-0.5">
                Acquired ${item.propertyCategory} at <span class="text-[#C6A15B]">${item.projectName}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    if (dotsContainer) {
      dotsContainer.innerHTML = list.map((_, idx) => `
        <button type="button" class="w-3 h-3 rounded-full transition-all ${idx === 0 ? 'bg-[#C6A15B] w-8' : 'bg-slate-300'}" 
                onclick="window.app.jumpToTestimonial(${idx})" aria-label="Slide ${idx + 1}"></button>
      `).join('');
    }
  }

  function rotateTestimonial(step) {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('#testimonial-dots button');
    if (!cards.length) return;

    cards[state.testimonialIndex].classList.add('hidden');
    dots[state.testimonialIndex].classList.remove('bg-[#C6A15B]', 'w-8');
    dots[state.testimonialIndex].classList.add('bg-slate-300');

    state.testimonialIndex = (state.testimonialIndex + step + cards.length) % cards.length;

    cards[state.testimonialIndex].classList.remove('hidden');
    dots[state.testimonialIndex].classList.remove('bg-slate-300');
    dots[state.testimonialIndex].classList.add('bg-[#C6A15B]', 'w-8');
  }

  function setupTestimonialAutoSlide() {
    clearInterval(state.testimonialTimer);
    state.testimonialTimer = setInterval(() => {
      rotateTestimonial(1);
    }, 6000);
  }

  function resetTestimonialTimer() {
    clearInterval(state.testimonialTimer);
    setupTestimonialAutoSlide();
  }

  // ==========================================
  // 7. ENQUIRY & LEAD GENERATION SYSTEM
  // ==========================================
  function initLeadsDatabase() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        state.leads = JSON.parse(stored);
      } else {
        // Initialize with realistic seed leads
        state.leads = [...window.PROPERTY_DATA.seedLeads];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.leads));
      }
    } catch (err) {
      console.warn('LocalStorage unavailable, using in-memory store', err);
      state.leads = [...window.PROPERTY_DATA.seedLeads];
    }
  }

  function initEnquiryModal() {
    const modal = document.getElementById('enquiry-modal');
    const closeBtn = document.getElementById('close-enquiry-modal');
    const form = document.getElementById('lead-enquiry-form');
    const newEnquiryBtn = document.getElementById('submit-another-enquiry-btn');

    // Trigger buttons
    document.querySelectorAll('.open-enquiry-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        openEnquiryModal('General Inquiry', 'Flats');
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeEnquiryModal);
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeEnquiryModal();
      });
    }

    if (newEnquiryBtn) {
      newEnquiryBtn.addEventListener('click', resetEnquiryFormView);
    }

    if (form) {
      form.addEventListener('submit', handleEnquirySubmit);
    }
  }

  function openEnquiryModal(propertyName = '', category = 'Flats') {
    const modal = document.getElementById('enquiry-modal');
    const formBox = document.getElementById('enquiry-form-view');
    const successBox = document.getElementById('enquiry-success-view');
    const propInput = document.getElementById('enquiry-property-name');
    const catSelect = document.getElementById('enquiry-category');
    const modalSubtitle = document.getElementById('enquiry-modal-subtitle');

    if (!modal) return;

    // Reset views
    if (formBox) formBox.classList.remove('hidden');
    if (successBox) successBox.classList.add('hidden');

    if (propInput) {
      propInput.value = propertyName || '';
    }
    if (catSelect && category) {
      catSelect.value = category;
    }
    if (modalSubtitle) {
      modalSubtitle.textContent = propertyName 
        ? `Requesting preferential pricing & brochure for: ${propertyName}`
        : 'Connect with a certified Property Sapphire luxury advisor today.';
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Restart 2-minute timer on opening so it doesn't interrupt ongoing interaction
    startEnquiryPopupTimer();

    // Focus on first input
    setTimeout(() => {
      const nameInput = document.getElementById('enquiry-full-name');
      if (nameInput) nameInput.focus();
    }, 200);
  }

  function closeEnquiryModal() {
    const modal = document.getElementById('enquiry-modal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';

    // Reset 2-minute timer from the moment user closes the modal
    startEnquiryPopupTimer();
  }

  // ==========================================
  // RECURRING 2-MINUTE ENQUIRY POPUP ENGINE
  // ==========================================
  const ENQUIRY_POPUP_INTERVAL_MS = 2 * 60 * 1000; // 2 minutes (120,000 ms)

  function initRecurringEnquiryPopup() {
    startEnquiryPopupTimer();
  }

  function startEnquiryPopupTimer() {
    if (state.enquiryPopupTimer) {
      clearInterval(state.enquiryPopupTimer);
    }
    state.enquiryPopupTimer = setInterval(() => {
      triggerPeriodicEnquiryPopup();
    }, ENQUIRY_POPUP_INTERVAL_MS);
  }

  function triggerPeriodicEnquiryPopup() {
    const modal = document.getElementById('enquiry-modal');
    const adminModal = document.getElementById('admin-portal-modal');
    const videoModal = document.getElementById('video-modal');

    // Do not interrupt if any modal is already active
    if (modal && modal.classList.contains('active')) return;
    if (adminModal && adminModal.classList.contains('active')) return;
    if (videoModal && videoModal.classList.contains('active')) return;

    // Do not interrupt if user is actively filling out any form field
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT')) {
      return;
    }

    // Auto-open Enquiry Modal for luxury consultation
    openEnquiryModal('Personalized Real Estate Consultation', 'Flats');
    showToast('Advisory Notice: Our Property Sapphire Relationship Managers are available to assist you.', 'info');
  }

  function resetEnquiryFormView() {
    const formBox = document.getElementById('enquiry-form-view');
    const successBox = document.getElementById('enquiry-success-view');
    const form = document.getElementById('lead-enquiry-form');

    if (formBox) formBox.classList.remove('hidden');
    if (successBox) successBox.classList.add('hidden');
    if (form) form.reset();
  }

  // Handle Form Submission with Strict Validation & Backend Persistence
  function handleEnquirySubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = document.getElementById('enquiry-submit-btn');
    const submitSpinner = document.getElementById('enquiry-spinner');
    const submitBtnText = document.getElementById('enquiry-btn-text');

    const fullName = document.getElementById('enquiry-full-name').value.trim();
    const email = document.getElementById('enquiry-email').value.trim();
    const phone = document.getElementById('enquiry-phone').value.trim();
    const category = document.getElementById('enquiry-category').value;
    const location = document.getElementById('enquiry-location').value.trim();
    const propertyName = document.getElementById('enquiry-property-name').value.trim();
    const message = document.getElementById('enquiry-message').value.trim();

    // 1. Validation Rules
    let isValid = true;
    clearFormErrors();

    if (!fullName || fullName.length < 3) {
      showFieldError('enquiry-full-name', 'Please enter your full legal name (at least 3 characters).');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      showFieldError('enquiry-email', 'Please enter a valid email address.');
      isValid = false;
    }

    // Indian Mobile Number Validation: 10 digits starting with 6, 7, 8, or 9
    const cleanPhone = phone.replace(/[\s\-\+\(\)]/g, '');
    const indianMobileRegex = /^(?:91)?[6789]\d{9}$/;
    if (!phone || !indianMobileRegex.test(cleanPhone)) {
      showFieldError('enquiry-phone', 'Please enter a valid 10-digit Indian contact number (starts with 6-9).');
      isValid = false;
    }

    if (!isValid) return;

    // 2. Accidental Double Submission Prevention
    if (submitBtn) {
      submitBtn.disabled = true;
      if (submitSpinner) submitSpinner.classList.remove('hidden');
      if (submitBtnText) submitBtnText.textContent = 'Saving Enquiry Securely...';
    }

    // 3. Persist Lead to Database
    setTimeout(() => {
      try {
        const uniqueId = `PS-LEAD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        const now = new Date();
        const formattedDate = `${now.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })} ${now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;

        const newLead = {
          id: uniqueId,
          fullName,
          email,
          phone: cleanPhone.length === 10 ? `+91 ${cleanPhone}` : phone,
          interestedIn: category,
          propertyName: propertyName || 'General Portfolio Enquiry',
          preferredLocation: location || 'Any Prime Destination',
          message: message || 'Interested in floor plans, pricing sheet, and site inspection.',
          date: formattedDate,
          timestamp: Date.now(),
          status: 'New',
          notes: 'Customer submitted via website enquiry form.'
        };

        // Save to state and localStorage
        state.leads.unshift(newLead);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.leads));

        // Render Confirmation View
        renderSubmissionSuccess(newLead);
        updateLeadBadges();
        showToast(`Enquiry registered! Reference: ${uniqueId}`, 'success');

      } catch (error) {
        console.error('Lead storage failed:', error);
        alert('An error occurred saving your enquiry. Please check your connection.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          if (submitSpinner) submitSpinner.classList.add('hidden');
          if (submitBtnText) submitBtnText.textContent = 'SUBMIT ENQUIRY';
        }
      }
    }, 700);
  }

  function showFieldError(fieldId, errorMsg) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    field.classList.add('input-error');
    let errEl = field.parentElement.querySelector('.field-error-msg');
    if (!errEl) {
      errEl = document.createElement('p');
      errEl.className = 'field-error-msg text-xs text-red-600 mt-1 font-medium';
      field.parentElement.appendChild(errEl);
    }
    errEl.textContent = errorMsg;
  }

  function clearFormErrors() {
    document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    document.querySelectorAll('.field-error-msg').forEach(el => el.remove());
  }

  function renderSubmissionSuccess(lead) {
    const formBox = document.getElementById('enquiry-form-view');
    const successBox = document.getElementById('enquiry-success-view');

    if (formBox) formBox.classList.add('hidden');
    if (successBox) {
      successBox.classList.remove('hidden');

      const refEl = document.getElementById('success-lead-ref');
      const detailsEl = document.getElementById('success-lead-details');
      const waBtn = document.getElementById('success-whatsapp-btn');

      if (refEl) refEl.textContent = lead.id;
      if (detailsEl) {
        detailsEl.innerHTML = `
          <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-1.5 text-slate-700">
            <div><span class="font-bold text-[#102B50]">Name:</span> ${lead.fullName}</div>
            <div><span class="font-bold text-[#102B50]">Mobile:</span> ${lead.phone}</div>
            <div><span class="font-bold text-[#102B50]">Property:</span> ${lead.propertyName} (${lead.interestedIn})</div>
            <div><span class="font-bold text-[#102B50]">Time:</span> ${lead.date}</div>
          </div>
        `;
      }

      if (waBtn) {
        const text = encodeURIComponent(`Hello Property Sapphire team, I submitted an enquiry for ${lead.propertyName} (Ref: ${lead.id}). Please assist.`);
        waBtn.href = `https://wa.me/919880012345?text=${text}`;
      }
    }
  }

  // ==========================================
  // 8. ADMIN LEAD MANAGEMENT PORTAL
  // ==========================================
  function initAdminPortal() {
    const openTriggers = document.querySelectorAll('.open-admin-portal');
    const closeBtn = document.getElementById('close-admin-portal');
    const modal = document.getElementById('admin-portal-modal');
    const searchInput = document.getElementById('admin-lead-search');
    const statusFilter = document.getElementById('admin-status-filter');
    const exportBtn = document.getElementById('admin-export-csv-btn');

    openTriggers.forEach(btn => {
      btn.addEventListener('click', openAdminPortal);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeAdminPortal);
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAdminPortal();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderAdminLeadTable);
    }

    if (statusFilter) {
      statusFilter.addEventListener('change', renderAdminLeadTable);
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', exportLeadsToCSV);
    }
  }

  function openAdminPortal() {
    const modal = document.getElementById('admin-portal-modal');
    if (!modal) return;
    renderAdminLeadTable();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAdminPortal() {
    const modal = document.getElementById('admin-portal-modal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function renderAdminLeadTable() {
    const tableBody = document.getElementById('admin-leads-tbody');
    const totalCountEl = document.getElementById('admin-total-leads');
    const newCountEl = document.getElementById('admin-new-leads');
    const inProgressCountEl = document.getElementById('admin-inprogress-leads');
    const searchInput = document.getElementById('admin-lead-search');
    const statusFilter = document.getElementById('admin-status-filter');

    if (!tableBody) return;

    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const status = statusFilter ? statusFilter.value : 'all';

    // Filter leads
    const filtered = state.leads.filter(lead => {
      const matchesQuery = !query || 
        lead.fullName.toLowerCase().includes(query) ||
        lead.phone.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.propertyName.toLowerCase().includes(query) ||
        lead.id.toLowerCase().includes(query);

      const matchesStatus = (status === 'all') || (lead.status === status);
      return matchesQuery && matchesStatus;
    });

    // Update Counter Stats
    if (totalCountEl) totalCountEl.textContent = state.leads.length;
    if (newCountEl) newCountEl.textContent = state.leads.filter(l => l.status === 'New').length;
    if (inProgressCountEl) inProgressCountEl.textContent = state.leads.filter(l => l.status === 'Contacted' || l.status === 'Site Visit Scheduled').length;

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" class="py-12 text-center text-slate-400">
            <svg class="w-12 h-12 mx-auto text-slate-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            No enquiries match the current filter criteria.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(lead => {
      const statusBadgeColors = {
        'New': 'bg-emerald-100 text-emerald-800 border-emerald-300',
        'Contacted': 'bg-blue-100 text-blue-800 border-blue-300',
        'Site Visit Scheduled': 'bg-purple-100 text-purple-800 border-purple-300',
        'Closed': 'bg-slate-100 text-slate-700 border-slate-300'
      };

      return `
        <tr class="border-b border-slate-100 hover:bg-slate-50/80 transition-colors text-xs">
          <td class="py-3.5 px-4 font-mono font-bold text-[#102B50] whitespace-nowrap">
            ${lead.id}
            <span class="block text-[10px] text-slate-400 font-sans font-normal">${lead.date}</span>
          </td>
          <td class="py-3.5 px-4 font-semibold text-slate-800">
            ${lead.fullName}
            <span class="block text-[11px] text-slate-400 font-normal">${lead.email}</span>
          </td>
          <td class="py-3.5 px-4 font-medium text-slate-700 whitespace-nowrap">
            ${lead.phone}
          </td>
          <td class="py-3.5 px-4 font-medium text-slate-800 max-w-[200px]">
            <div class="truncate font-bold text-[#174A85]">${lead.propertyName}</div>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">${lead.interestedIn}</span>
          </td>
          <td class="py-3.5 px-4 max-w-[220px]">
            <p class="text-[11px] text-slate-600 line-clamp-2" title="${lead.message}">
              ${lead.message}
            </p>
          </td>
          <td class="py-3.5 px-4 whitespace-nowrap">
            <select onchange="window.app.updateLeadStatus('${lead.id}', this.value)" 
                    class="text-[11px] font-bold px-2 py-1 rounded-md border ${statusBadgeColors[lead.status] || 'bg-slate-100'} cursor-pointer focus:outline-none">
              <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
              <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
              <option value="Site Visit Scheduled" ${lead.status === 'Site Visit Scheduled' ? 'selected' : ''}>Site Visit Scheduled</option>
              <option value="Closed" ${lead.status === 'Closed' ? 'selected' : ''}>Closed</option>
            </select>
          </td>
          <td class="py-3.5 px-4 text-right whitespace-nowrap">
            <button type="button" onclick="window.app.deleteLead('${lead.id}')" 
                    class="p-1.5 text-slate-400 hover:text-red-600 transition-colors rounded hover:bg-red-50" title="Delete Lead">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function updateLeadStatus(leadId, newStatus) {
    const lead = state.leads.find(l => l.id === leadId);
    if (!lead) return;

    lead.status = newStatus;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.leads));
    renderAdminLeadTable();
    updateLeadBadges();
    showToast(`Lead ${leadId} status set to: ${newStatus}`, 'info');
  }

  function deleteLead(leadId) {
    if (!confirm(`Are you sure you want to delete lead ${leadId}?`)) return;

    state.leads = state.leads.filter(l => l.id !== leadId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.leads));
    renderAdminLeadTable();
    updateLeadBadges();
    showToast(`Lead ${leadId} deleted.`, 'info');
  }

  function exportLeadsToCSV() {
    if (!state.leads.length) {
      alert('No leads available to export.');
      return;
    }

    const headers = ['Lead ID', 'Full Name', 'Phone', 'Email', 'Interested In', 'Property Name', 'Preferred Location', 'Message', 'Submission Date', 'Status'];
    const rows = state.leads.map(l => [
      `"${l.id}"`,
      `"${l.fullName.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.email}"`,
      `"${l.interestedIn}"`,
      `"${l.propertyName.replace(/"/g, '""')}"`,
      `"${l.preferredLocation.replace(/"/g, '""')}"`,
      `"${l.message.replace(/"/g, '""')}"`,
      `"${l.date}"`,
      `"${l.status}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Property_Sapphire_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Leads CSV successfully generated and downloaded.', 'success');
  }

  function updateLeadBadges() {
    const badges = document.querySelectorAll('.admin-leads-badge-count');
    const newCount = state.leads.filter(l => l.status === 'New').length;
    badges.forEach(b => {
      b.textContent = newCount;
      b.style.display = newCount > 0 ? 'inline-flex' : 'none';
    });
  }

  // ==========================================
  // 9. TOAST NOTIFICATION UTILITY
  // ==========================================
  function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';

    const iconSvg = type === 'success'
      ? `<svg class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`
      : `<svg class="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;

    toast.innerHTML = `
      ${iconSvg}
      <div class="flex-1 text-xs text-slate-800 font-semibold leading-relaxed">${message}</div>
      <button type="button" class="text-slate-400 hover:text-slate-700 ml-2" onclick="this.parentElement.remove()">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 50);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  }

  // ==========================================
  // 10. KEYBOARD SHORTCUTS (ESC to close modals)
  // ==========================================
  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEnquiryModal();
        closeVideoModal();
        closeAdminPortal();
        toggleMobileMenu(false);
      }
      // Hotkey: Ctrl + Shift + A to open Admin Leads portal
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminPortal();
      }
    });
  }

  // Helper escape
  function escapeString(str) {
    if (!str) return '';
    return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  }

  // Expose API to window for inline onclick handlers
  window.app = {
    navigateCardImage,
    openEnquiryForProperty: openEnquiryModal,
    jumpToTestimonial: (idx) => {
      const cards = document.querySelectorAll('.testimonial-card');
      const dots = document.querySelectorAll('#testimonial-dots button');
      if (!cards[idx]) return;

      cards[state.testimonialIndex].classList.add('hidden');
      dots[state.testimonialIndex].classList.remove('bg-[#C6A15B]', 'w-8');
      dots[state.testimonialIndex].classList.add('bg-slate-300');

      state.testimonialIndex = idx;

      cards[idx].classList.remove('hidden');
      dots[idx].classList.remove('bg-slate-300');
      dots[idx].classList.add('bg-[#C6A15B]', 'w-8');
      resetTestimonialTimer();
    },
    updateLeadStatus,
    deleteLead,
    exportLeadsToCSV,
    openAdminPortal,
    closeAdminPortal,
    triggerPeriodicEnquiryPopup
  };

})();
