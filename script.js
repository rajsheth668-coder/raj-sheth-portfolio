/* ==========================================================================
   Raj Sheth Portfolio — Interactive Behaviors
   Handles gallery discipline filtering, track jumps, case study modal,
   mobile drawer toggle, and clipboard contact copy.
   ========================================================================== */

(() => {
  'use strict';

  const WORK_DETAILS = {
    'corporate-profiles': {
      meta: 'BRAND & PRINT · SCS TECH INDIA PVT. LTD. · 2025–2026',
      title: 'Corporate Profiles & Executive Collateral',
      image: 'assets/work-corporate-profiles.jpg',
      alt: 'Architectural hardcover company profile and brochure mockup with neon lime bookmark ribbon',
      summary:
        'Designed comprehensive company profiles, corporate brochures, and executive visual communication materials for SCS Tech India Pvt. Ltd., its CEO, CAPL (Central Automobile Pvt. Ltd.), and ISWM digital transformation initiatives.',
      deliverables: [
        'Executive company profiles & printed/digital brochures for SCS Tech India & CEO communications',
        'Corporate brand collateral for CAPL (Central Automobile Pvt. Ltd.)',
        'Project-specific profiles & stakeholder decks for ISWM and digital transformation programs'
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Canva']
    },
    'motion-reels': {
      meta: 'VIDEO & MOTION · SCS TECH INDIA / ADR MEDIA · 2024–2026',
      title: 'Short-Form Reels & Motion Graphics',
      image: 'assets/work-motion-reels.jpg',
      alt: 'Minimalist matte black film clapperboard with neon lime kinetic ribbon',
      summary:
        'End-to-end editing and motion graphics for informative short-form videos, Instagram Reels, and YouTube Shorts — translating complex technology and client messages into crisp, rhythmic visual stories.',
      deliverables: [
        'Informative short-form videos & explainers for SCS Tech India technology initiatives',
        'Motion graphics, kinetic typography, VFX transitions, and paced visual storytelling',
        'Multi-format cuts optimized for vertical Reels, YouTube Shorts, and LinkedIn video'
      ],
      tools: ['Adobe Premiere Pro', 'After Effects', 'Filmora', 'Sound Design']
    },
    'social-carousels': {
      meta: 'BRAND & SOCIAL · SCS TECH INDIA PVT. LTD. · 2025–2026',
      title: 'Infographics & LinkedIn Carousels',
      image: 'assets/work-social-carousels.jpg',
      alt: 'Floating layered editorial display tiles and geometric infographic blocks',
      summary:
        'Structured multi-slide LinkedIn carousels, editorial infographics, and campaign posts designed to make enterprise technology, digital transformation, and product messaging immediately clear and scannable.',
      deliverables: [
        'LinkedIn educational carousels & thought-leadership visual series',
        'Data-driven infographics simplifying ISWM and digital transformation workflows',
        'Consistent social media post systems tailored for B2B engagement'
      ],
      tools: ['Adobe Illustrator', 'Photoshop', 'Canva', 'Figma']
    },
    'ai-3d-pipeline': {
      meta: 'AI & 3D WORKFLOW · EMERGING CREATIVE STACK · 2025–2026',
      title: 'Generative Visuals & 3D Assets',
      image: 'assets/work-ai-3d-pipeline.jpg',
      alt: 'Sculptural faceted polyhedral vessel split between obsidian ceramic and neon lime wireframe mesh',
      summary:
        'Integrating next-generation AI image, video, and 3D asset tools directly into traditional Adobe design and motion pipelines to accelerate concept ideation, scene generation, and custom spatial assets.',
      deliverables: [
        'Concept art, retouching, and custom visual plates via Nano Banana Pro & Adobe Firefly',
        'AI-assisted motion sequences and scene exploration with Runway & Higgsfield',
        'Rapid 3D object & asset prototyping with Meshy AI paired with ChatGPT, Gemini, Claude & Canva AI'
      ],
      tools: ['Nano Banana Pro', 'Adobe Firefly', 'Runway', 'Higgsfield', 'Meshy AI', 'Gemini / Claude / ChatGPT']
    },
    'festival-campaigns': {
      meta: 'VIDEO & AUDIO · ADR MEDIA PRODUCTIONS · 2024–2025',
      title: 'Festival & Promotional Campaigns',
      image: 'assets/work-festival-campaigns.jpg',
      alt: 'Studio condenser microphone and rotary audio dial with neon lime markings',
      summary:
        'Multi-client promotional video edits, festival campaigns, and dynamic social media reels crafted at ADR Media Productions — built on tight pacing, transition choreography, SFX, and music synchronization.',
      deliverables: [
        'High-energy festival campaign promos and multi-client social video suites',
        'Precision sound-effects layering, beat-synced edits, and audio-visual pacing',
        'Parallel multi-project delivery under rapid agency production deadlines'
      ],
      tools: ['Adobe Premiere Pro', 'After Effects', 'Filmora', 'SFX & Music Sync']
    },
    'realestate-print': {
      meta: 'PRINT & BRAND · 6IXMEDIA · 2023–2024',
      title: 'Real Estate Cutouts & Newspaper Print',
      image: 'assets/work-realestate-print.jpg',
      alt: 'Minimalist white architectural scale model resting on folded print layout with neon lime crop marks',
      summary:
        'Real estate campaign design spanning social media creatives, precision architectural cutouts, and large-format newspaper advertisement layouts engineered for both print clarity and promotional impact.',
      deliverables: [
        'Real estate cutouts and high-resolution composite marketing visuals',
        'Press-ready newspaper advertisement creatives aligned with campaign goals',
        'Property launch social media creatives and promotional marketing collateral'
      ],
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Print Pre-Press', 'Canva']
    }
  };

  // Gallery Filtering
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  const trackJumpBtns = Array.from(document.querySelectorAll('.track-jump'));

  function applyFilter(category) {
    filterChips.forEach((chip) => {
      const isMatch = chip.dataset.filter === category;
      chip.classList.toggle('is-active', isMatch);
      chip.setAttribute('aria-pressed', String(isMatch));
    });

    let visibleIndex = 0;
    workCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) {
        // Re-apply subtle vertical rhythm stagger only on alternating cards
        card.classList.toggle('work-card--offset', visibleIndex % 2 === 1);
        visibleIndex += 1;
      }
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      applyFilter(chip.dataset.filter || 'all');
    });
  });

  trackJumpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.dataset.filterJump || 'all';
      applyFilter(targetFilter);
      const worksSection = document.getElementById('works');
      if (worksSection) {
        worksSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Case Study Modal with Focus Restoration & Escape Handling
  const modal = document.getElementById('work-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImage = document.getElementById('modal-image');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalTools = document.getElementById('modal-tools');

  let lastTrigger = null;

  function openWorkModal(workId, triggerEl) {
    const data = WORK_DETAILS[workId];
    if (!data || !modal) return;

    lastTrigger = triggerEl || document.activeElement;
    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalDeliverables.innerHTML = '';
    data.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalDeliverables.appendChild(li);
    });

    modalTools.innerHTML = '';
    data.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.className = 'modal-tool-pill';
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeWorkModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  workCards.forEach((card) => {
    const trigger = card.querySelector('.work-card-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        openWorkModal(card.dataset.workId, trigger);
      });
    }
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeWorkModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeWorkModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeWorkModal();
    }
  });

  // Clipboard Copy Actions
  const copyChips = Array.from(document.querySelectorAll('.copy-chip'));
  const copyStatus = document.querySelector('.copy-status');
  let copyTimer = null;

  copyChips.forEach((chip) => {
    chip.addEventListener('click', async () => {
      const value = chip.dataset.copy || '';
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        if (copyStatus) {
          copyStatus.textContent = `Copied: ${value}`;
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            copyStatus.textContent = '';
          }, 2600);
        }
      } catch {
        if (copyStatus) {
          copyStatus.textContent = value;
        }
      }
    });
  });
})();
