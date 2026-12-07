/**
 * Webzome Pure UI/UX Demo Store (localStorage-backed)
 * Enables full interactive walkthroughs on GitHub Pages without a backend server.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'webzome_ui_demo_state_v1';

  const TEMPLATES = [
    {
      id: 1,
      slug: 'template-1',
      name: 'Template 1 – Corporate Blue',
      description: 'Clean corporate layout with glass navbar, hero slider, services grid, products, galleries, and contact maps.',
      image: 'static/assets/images/temp1.png',
      previewPath: 'templates/template-1/index.html',
      brandDefault: 'MyWebsite'
    },
    {
      id: 2,
      slug: 'template-2',
      name: 'Template 2 – Green Growth',
      description: 'Fresh emerald & nature-inspired business theme tailored for agencies, consultants, and eco-brands.',
      image: 'static/assets/images/temp2.png',
      previewPath: 'templates/template-2/index.html',
      brandDefault: 'Green Growth'
    },
    {
      id: 3,
      slug: 'template-3',
      name: 'Template 3 – Urban Purple',
      description: 'Bold modern purple studio theme with vibrant gradients and showcase sections.',
      image: 'static/assets/images/temp3.png',
      previewPath: 'templates/template-3/index.html',
      brandDefault: 'Urban Purple'
    },
    {
      id: 4,
      slug: 'template-4',
      name: 'Template 4 – Modern Professional',
      description: 'Crisp cyan-accented professional layout ideal for tech startups, SaaS, and digital agencies.',
      image: 'static/assets/images/temp4.png',
      previewPath: 'templates/template-4/index.html',
      brandDefault: 'Modern Professional'
    },
    {
      id: 5,
      slug: 'template-5',
      name: 'Template 5 – Creative Dark',
      description: 'Sleek dark-gold portfolio studio design built for creatives, photographers, and luxury brands.',
      image: 'static/assets/images/temp5.png',
      previewPath: 'templates/template-5/index.html',
      brandDefault: 'Creative Dark'
    }
  ];

  const PACKAGES = [
    {
      id: 1,
      name: 'Starter Pack',
      type: 'FREE',
      monthsDisplay: '1 month',
      actualPrice: 1800,
      displayPrice: 0,
      savings: 1800,
      isPopular: false,
      features: ['1 Active Domain', 'Free Web Hosting', 'SEO Settings Included']
    },
    {
      id: 2,
      name: '1 Month Plan',
      type: 'PAID',
      monthsDisplay: '1 month',
      actualPrice: 499,
      displayPrice: 99,
      savings: 400,
      isPopular: false,
      features: ['2 Active Domains', 'Free Web Hosting', 'SEO Settings Included']
    },
    {
      id: 3,
      name: '1 Year Plan',
      type: 'PAID',
      monthsDisplay: '12 months',
      actualPrice: 4999,
      displayPrice: 999,
      savings: 4000,
      isPopular: true,
      features: ['5 Active Domains', 'Free Web Hosting', 'SEO Settings Included']
    },
    {
      id: 4,
      name: '5 Year Plan',
      type: 'PAID',
      monthsDisplay: '60 months',
      actualPrice: 19999,
      displayPrice: 3999,
      savings: 16000,
      isPopular: false,
      features: ['10 Active Domains', 'Free Web Hosting', 'SEO Settings Included']
    }
  ];

  function createDefaultSections(brandName, templateId) {
    const assetPrefix = '../templates/template-1/';
    return {
      logo: {
        type: 'text',
        text: brandName || 'MyWebsite',
        imageUrl: ''
      },
      brochure: {
        visible: true,
        name: 'Our Brochure.pdf',
        sizeFormatted: '0.45 MB',
        url: '../static/assets/brochure.pdf'
      },
      social: {
        visible: true,
        platforms: {
          facebook: { url: 'https://facebook.com', order: 1 },
          instagram: { url: 'https://instagram.com', order: 2 },
          twitter: { url: 'https://x.com', order: 3 },
          linkedin: { url: 'https://linkedin.com', order: 4 },
          youtube: { url: 'https://youtube.com', order: 5 },
          pinterest: { url: 'https://pinterest.com', order: 6 },
          tiktok: { url: 'https://tiktok.com', order: 7 }
        }
      },
      menu: {
        home: { label: 'Home', visible: true, order: 1 },
        about: { label: 'About Us', visible: true, order: 2 },
        services: { label: 'Services', visible: true, order: 3 },
        products: { label: 'Products', visible: true, order: 4 },
        photo_gallery: { label: 'Photos', visible: true, order: 5 },
        video_gallery: { label: 'Videos', visible: true, order: 6 },
        contact: { label: 'Contact Us', visible: true, order: 7 },
        enquiry: { label: 'Enquiry', visible: true, order: 8 }
      },
      banners: [
        {
          image_order: 1,
          slider_type: 'image',
          image_url: assetPrefix + 'images/banner1.jpg',
          image_title: 'Website Design & Development',
          image_content: '<p>Make it your dream website</p>',
          background_color: '#1e1b4b'
        },
        {
          image_order: 2,
          slider_type: 'image',
          image_url: assetPrefix + 'images/seo.jpg',
          image_title: 'SEO & Growth',
          image_content: '<p>Reach the audience you deserve</p>',
          background_color: '#0f172a'
        },
        {
          image_order: 3,
          slider_type: 'image',
          image_url: assetPrefix + 'images/analyze.jpg',
          image_title: 'Creative Strategy',
          image_content: '<p>Design that drives real business results</p>',
          background_color: '#1e293b'
        },
        {
          image_order: 4,
          slider_type: 'image',
          image_url: assetPrefix + 'images/prod.jpg',
          image_title: 'Ongoing Support',
          image_content: "<p>We're with you after go-live</p>",
          background_color: '#312e81'
        }
      ],
      about: {
        title: 'About Us',
        content: "<p>We combine creativity, strategy, and technology to deliver stunning websites that drive real business results. Whether you're a startup or a large enterprise, we tailor our approach to meet your unique needs.</p><p>Our approach blends creativity with strategy, ensuring every design is not just visually appealing but also purposeful and user-centric.</p>",
        images: [
          { id: 1, url: assetPrefix + 'images/ab1.jpg' },
          { id: 2, url: assetPrefix + 'images/analyze.jpg' },
          { id: 3, url: assetPrefix + 'images/products.jpg' }
        ]
      },
      services: {
        title: 'Our Services',
        description: '<p>Explore the wide range of solutions and support we offer to grow your business.</p>',
        items: [
          { id: 1, text: 'Custom Website Development' },
          { id: 2, text: 'UI/UX Design & Strategy' },
          { id: 3, text: 'Responsive Web Design' },
          { id: 4, text: 'E-commerce Development' },
          { id: 5, text: 'SEO & Performance Optimization' },
          { id: 6, text: 'Maintenance & Support' }
        ]
      },
      products: {
        title: 'Our Featured Products',
        description: '<p>A glimpse into our latest products and innovations.</p>',
        items: [
          { id: 1, name: 'Startup Launcher', image: assetPrefix + 'images/launch.jpg', accept_payment: false, currency: 'INR', product_price: '', payment_script: '' },
          { id: 2, name: 'E-Commerce Engine', image: assetPrefix + 'images/ecom.jpg', accept_payment: false, currency: 'INR', product_price: '', payment_script: '' },
          { id: 3, name: 'UI/UX Studio Suite', image: assetPrefix + 'images/uiux.jpg', accept_payment: false, currency: 'INR', product_price: '', payment_script: '' },
          { id: 4, name: 'Smart Product Showcase', image: assetPrefix + 'images/smartprod.jpg', accept_payment: false, currency: 'INR', product_price: '', payment_script: '' }
        ]
      },
      photos: {
        title: 'Our Creative Showcase',
        description: '<p>A glimpse into our latest designs, concepts, and digital innovations.</p>',
        items: [
          { id: 1, url: assetPrefix + 'images/ab1.jpg' },
          { id: 2, url: assetPrefix + 'images/gal1.jpg' },
          { id: 3, url: assetPrefix + 'images/about_img.jpg' },
          { id: 4, url: assetPrefix + 'images/gal3.jpg' },
          { id: 5, url: assetPrefix + 'images/seo.jpg' },
          { id: 6, url: assetPrefix + 'images/gal4.jpg' }
        ]
      },
      videos: {
        title: 'Our Video Highlights',
        description: '<p>Discover our projects, tutorials, and insights through our curated video gallery.</p>',
        items: [
          { id: 1, url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', platform: 'YouTube' },
          { id: 2, url: 'https://www.youtube.com/watch?v=3fumBcKC6RE', platform: 'YouTube' },
          { id: 3, url: 'https://www.youtube.com/watch?v=ScMzIvxBSi4', platform: 'YouTube' }
        ]
      },
      contact: {
        title: 'Get in Touch',
        description: "<p>We're here to assist you. Reach out through any of our locations below.</p>",
        locations: [
          {
            id: 1,
            company_name: 'New York Office',
            company_address: 'Address 1, NY',
            company_phone: '+1 234 567 890',
            company_email: 'ny@example.com',
            map_embed_link: 'https://maps.google.com/maps?q=New+York&t=&z=13&ie=UTF8&iwloc=&output=embed'
          },
          {
            id: 2,
            company_name: 'London Office',
            company_address: 'Address 2, London',
            company_phone: '+44 20 7946 0958',
            company_email: 'london@example.com',
            map_embed_link: 'https://maps.google.com/maps?q=London&t=&z=13&ie=UTF8&iwloc=&output=embed'
          }
        ]
      },
      enquiry: {
        title: 'Enquire Us',
        description: "<p>Have questions or need assistance? Reach out to us and we'll respond promptly.</p>",
        showName: true,
        requireName: true,
        showPhone: true,
        requirePhone: true,
        showEmail: true,
        requireEmail: true,
        showMessage: true,
        requireMessage: true,
        defaultEmail: 'admin@domain.com',
        fromEmail: 'noreply@domain.com',
        toEmails: 'admin@domain.com',
        ccEmails: '',
        bccEmails: ''
      }
    };
  }

  function createInitialState() {
    return {
      currentDomainId: 1,
      currentPlanId: 2,
      user: {
        name: 'Alex Morgan',
        email: 'alex@webzome.com',
        accountType: 'business'
      },
      domains: [
        {
          id: 1,
          domain_name: 'mybrand',
          template_id: 1,
          website_status: 'PUBLISHED',
          visit_count: 1428,
          created_date: '12 Jan 2026',
          subscription_end: '12 Jan 2027',
          subscription_plan: '1 Year Plan',
          is_expiring_soon: false,
          is_expired: false,
          sections: createDefaultSections('MyBrand Studio', 1)
        },
        {
          id: 2,
          domain_name: 'greengrowth',
          template_id: 2,
          website_status: 'PUBLISHED',
          visit_count: 864,
          created_date: '05 Mar 2026',
          subscription_end: '14 Dec 2026',
          subscription_plan: '1 Month Plan',
          is_expiring_soon: true,
          is_expired: false,
          sections: createDefaultSections('Green Growth', 2)
        },
        {
          id: 3,
          domain_name: 'creativehub',
          template_id: 5,
          website_status: 'UNPUBLISHED',
          visit_count: 312,
          created_date: '19 May 2026',
          subscription_end: '19 Jun 2026',
          subscription_plan: 'Starter Pack',
          is_expiring_soon: false,
          is_expired: false,
          sections: createDefaultSections('Creative Dark', 5)
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.domains)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('DemoStore load failed, resetting:', e);
    }
    const fresh = createInitialState();
    saveState(fresh);
    return fresh;
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('DemoStore save failed:', e);
    }
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function getCurrentDomain() {
    const state = loadState();
    const paramId = parseInt(getQueryParam('domain'), 10);
    const targetId = !isNaN(paramId) ? paramId : state.currentDomainId;
    let domain = state.domains.find(d => d.id === targetId) || state.domains[0];
    if (domain && domain.id !== state.currentDomainId) {
      state.currentDomainId = domain.id;
      saveState(state);
    }
    if (domain && !domain.sections) {
      domain.sections = createDefaultSections(domain.domain_name, domain.template_id);
      saveState(state);
    }
    return domain;
  }

  function setCurrentDomainId(domainId) {
    const state = loadState();
    state.currentDomainId = Number(domainId);
    saveState(state);
  }

  function updateDomain(domainId, updater) {
    const state = loadState();
    const idx = state.domains.findIndex(d => d.id === Number(domainId));
    if (idx === -1) return null;
    updater(state.domains[idx]);
    saveState(state);
    return state.domains[idx];
  }

  function addDomain(domainName) {
    const state = loadState();
    const clean = (domainName || '').trim().toLowerCase();
    const existing = state.domains.find(d => d.domain_name.toLowerCase() === clean);
    if (existing) {
      state.currentDomainId = existing.id;
      saveState(state);
      return existing;
    }
    const nextId = state.domains.reduce((max, d) => Math.max(max, d.id), 0) + 1;
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const createdStr = String(now.getDate()).padStart(2, '0') + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();
    const exp = new Date(now.getTime() + 30 * 86400000);
    const expStr = String(exp.getDate()).padStart(2, '0') + ' ' + months[exp.getMonth()] + ' ' + exp.getFullYear();

    const newDomain = {
      id: nextId,
      domain_name: clean,
      template_id: 1,
      website_status: 'PUBLISHED',
      visit_count: 1,
      created_date: createdStr,
      subscription_end: expStr,
      subscription_plan: 'Starter Pack',
      is_expiring_soon: false,
      is_expired: false,
      sections: createDefaultSections(clean, 1)
    };
    state.domains.unshift(newDomain);
    state.currentDomainId = newDomain.id;
    saveState(state);
    return newDomain;
  }

  function isDomainAvailable(domainName) {
    const state = loadState();
    const clean = (domainName || '').trim().toLowerCase();
    const reserved = ['admin', 'www', 'app', 'auth', 'api', 'mail', 'webzome'];
    if (reserved.includes(clean)) return false;
    return !state.domains.some(d => d.domain_name.toLowerCase() === clean);
  }

  global.WebzomeDemo = {
    TEMPLATES,
    PACKAGES,
    loadState,
    saveState,
    getQueryParam,
    getCurrentDomain,
    setCurrentDomainId,
    updateDomain,
    addDomain,
    isDomainAvailable,
    createDefaultSections
  };
})(window);
