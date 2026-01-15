import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        products: 'Products',
        whyUs: 'Why Us',
        contact: 'Contact',
      },
      hero: {
        title: 'The Millennial Secret of Morocco, Reinvented for Gulf Elegance',
        subtitle: 'Soraya\'z Cosmetics is your privileged partner for importing authentic and premium Moroccan beauty rituals, designed for the most demanding GCC markets.',
        ctaWhatsApp: 'Contact on WhatsApp',
        ctaForm: 'Contact Form',
      },
      about: {
        title: 'About Soraya\'z Cosmetics',
        heading: 'Moroccan Terroir, Ancestral Rituals, Premium Craftsmanship',
        description1: 'Soraya\'z Cosmetics embodies the essence of Moroccan beauty heritage, reimagined for the contemporary GCC market. Our products are born from ancestral rituals passed down through generations, combining traditional knowledge with modern excellence.',
        description2: 'Every product is carefully formulated using natural ingredients sourced directly from local Moroccan cooperatives, ensuring traceability, authenticity, and ethical practices. We are committed to delivering premium cosmetics that honor both heritage and innovation.',
        ingredients: 'Natural Moroccan Ingredients',
        ingredientsDesc: 'Sourced from local cooperatives committed to ethical and sustainable practices. Every ingredient is traceable and certified.',
        craftsmanship: 'Ancestral Craftsmanship',
        craftsmanshipDesc: 'Traditional methods combined with modern quality standards. Each product is a testament to Moroccan beauty rituals.',
        quality: 'Premium Export Quality',
        qualityDesc: 'Certified and compliant with international standards. Ready for distribution across GCC markets and beyond.',
      },
      products: {
        title: 'Our Premium Product Range',
        subtitle: 'Seven iconic Moroccan beauty products, each a masterpiece of natural ingredients and ancestral wisdom.',
        blackSoap: 'Moroccan Black Soap',
        blackSoapDesc: 'The legendary purifying soap made from olive oil and black olives. A centuries-old ritual for deep cleansing and skin renewal.',
        sugarScrub: 'Sugar Scrub',
        sugarScrubDesc: 'Gentle exfoliating scrub enriched with natural sugars and argan oil. Perfect for radiant, smooth skin.',
        arganOil: 'Pure Argan Oil',
        arganOilDesc: 'Liquid gold from Morocco. Cold-pressed argan oil for exceptional hydration, anti-aging benefits, and natural radiance.',
        ghassoulClay: 'Moroccan Ghassoul Clay',
        ghassoulClayDesc: 'Unique volcanic clay used for centuries to cleanse and revitalize skin and hair. Absorbs impurities while respecting natural balance.',
        roseWater: 'Rose Water',
        roseWaterDesc: 'Distilled from Damascus roses, our floral water tones, soothes and refreshes the skin. Ideal as an after-cleansing lotion or makeup fixer.',
        kessaGlove: 'Kessa Glove',
        kessaGloveDesc: 'The essential accessory for effective exfoliation with Black Soap. Its unique texture stimulates blood circulation for renewed skin.',
        tabrima: 'Moroccan Herbal Tabrima',
        tabrimaDesc: 'Powder of aromatic herbs and spices used as a body mask to unify complexion and soften skin. A traditional beauty secret for silky skin.',
        keyBenefits: 'Key Benefits',
      },
      whyChoose: {
        title: 'Why Choose Soraya\'z Cosmetics?',
        subtitle: 'The requirement of a trustworthy partnership based on quality, authenticity and excellence.',
        naturalIngredients: 'Traceable Natural Ingredients',
        naturalIngredientsDesc: 'Guaranteed purity, sourced directly from local cooperatives committed to ethical and sustainable practices.',
        heritageInnovation: 'Heritage and Innovation',
        heritageInnovationDesc: 'Ancestral beauty rituals reimagined for modern consumers. Authentic traditions meet contemporary excellence.',
        exportCapacity: 'Export & Private Label Capability',
        exportCapacityDesc: 'Production-ready for bulk orders, custom formulations, and private label solutions tailored to your brand.',
        privateLabelSolutions: 'Premium B2B Partnership',
        privateLabelSolutionsDesc: 'Dedicated support for distributors, concept stores, spas, and private label partners across the GCC.',
      },
      gccFocus: {
        title: 'Designed for the GCC Market',
        subtitle: 'Our commitment to Gulf excellence',
        culturalAdaptation: 'Cultural Alignment',
        culturalAdaptationDesc: 'Our packaging and communications resonate with Gulf aesthetics and values of premium elegance.',
        premiumQuality: 'Premium Quality',
        premiumQualityDesc: 'No compromises on quality, ensuring every product deserves the most prestigious resorts and concept stores.',
        regulatoryCompliance: 'Regulatory Compliance',
        regulatoryComplianceDesc: 'We work closely with experts to ensure compliance with GCC import regulations and standards.',
      },
      cta: {
        title: 'Develop Your Beauty Product Offering with Soraya\'z',
        subtitle: 'Whether you are a distributor, concept store, spa, or private label partner, our team is ready to support you.',
      },
      contact: {
        title: 'Get in Touch',
        subtitle: 'Fill out the form below and our team will contact you shortly.',
        companyName: 'Company Name',
        firstName: 'First Name',
        lastName: 'Last Name',
        country: 'Country',
        partnershipType: 'Partnership Type',
        email: 'Email',
        phone: 'Phone',
        message: 'Message',
        submit: 'Submit Request',
        submitting: 'Submitting...',
        successMessage: 'Thank you! Your request has been received. We will contact you shortly.',
        errorMessage: 'An error occurred. Please try again.',
        fillRequired: 'Please fill in all required fields',
        contactInfo: 'Contact Information',
        whatsappLabel: 'WHATSAPP (RECOMMENDED)',
        emailLabel: 'BUSINESS EMAIL',
        distributor: 'Distributor',
        privateLabel: 'Private Label',
        conceptStore: 'Concept Store',
        spaHammam: 'Spa & Hammam',
        other: 'Other',
      },
      footer: {
        copyright: '© 2025 Soraya\'z Cosmetics. All rights reserved. Premium natural Moroccan cosmetics for the GCC market.',
      },
      language: 'Language',
      testimonials: {
        title: 'Testimonials from Our Partners',
        subtitle: 'Discover why the biggest players in the industry trust Soraya\'z Cosmetics',
        testimonial1: {
          text: 'Soraya\'z Cosmetics transformed our product offering. The quality is exceptional and GCC customers are delighted.',
          author: 'Ahmed Al-Mansouri',
          company: 'Premium Distributor - Dubai',
          role: 'Commercial Director',
        },
        testimonial2: {
          text: 'A reliable and professional partner. Delivery times are respected and support is impeccable.',
          author: 'Fatima Al-Dosari',
          company: 'Spa Chain - Riyadh',
          role: 'General Manager',
        },
        testimonial3: {
          text: 'Soraya\'z private label solutions allowed us to launch our own line. Excellent ROI.',
          author: 'Mohammed Al-Otaibi',
          company: 'Luxury Concept Store - Doha',
          role: 'Founder',
        },
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
