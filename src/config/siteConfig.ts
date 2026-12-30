/**
 * Centralized business configuration for Elite Muscleworx.
 * All copy, hours, Vagaro destinations, review counts, and media paths live here
 * so updates never require editing individual layout components (WordPress ACF / Options ready).
 */

export const MEDIA_ASSETS = {
  heroTherapy: '/src/assets/images/hero_therapy_session_1798646511556.jpg',
  aboutRoom: '/src/assets/images/about_clinic_treatment_1798646512151.jpg',
  treatmentPerformance: '/src/assets/images/treatment_performance_1798646511978.jpg',
  treatmentSports: '/src/assets/images/treatment_sports_recovery_1798646512795.jpg',
  treatmentDeepTissue: '/src/assets/images/treatment_deep_tissue_1798646512642.jpg',
  clinicInterior: '/src/assets/images/clinic_interior_rockledge_1798646513040.jpg',
  therapistSara: '/src/assets/images/therapist_placeholder_sara_1798651807628.jpg',
  therapistChristine: '/src/assets/images/therapist_placeholder_christine_1798651808592.jpg',
  therapistAlexis: '/src/assets/images/therapist_placeholder_alexis_clean_1798651836487.jpg',
  therapistRachel: '/src/assets/images/therapist_placeholder_rachel_1798651808854.jpg',
} as const;

export interface VagaroLinksConfig {
  /** Leave empty until exact verified Vagaro URLs are confirmed by the business. */
  generalBooking: string;
  allTreatments: string;
  packages: string;
  giftCards: string;
  reviewsListing: string;
  therapists: Record<string, string>;
  treatments: Record<string, string>;
}

export const SITE_CONFIG = {
  businessName: 'Elite Muscleworx',
  tagline: 'Precision Therapy. Elite Results.',
  owner: 'Sara Ward',
  websiteUrl: 'https://elitemuscleworx.com/',
  logoSrc: '/assets/aistudio/image_8c4ab37e.png',
  licenseNumber: 'MM44901',
  rating: '5.0',
  reviewCount: 705,
  address: {
    street: '1203 Admiralty Boulevard',
    city: 'Rockledge',
    state: 'FL',
    zip: '32955',
    country: 'United States',
    full: '1203 Admiralty Boulevard, Rockledge, FL 32955',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=1203+Admiralty+Boulevard+Rockledge+FL+32955',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=1203+Admiralty+Boulevard,+Rockledge,+FL+32955&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    phoneDisplay: '(321) 345-3141',
    phoneHref: 'tel:+13213453141',
    email: 'elitemuscleworx@gmail.com',
    emailHref: 'mailto:elitemuscleworx@gmail.com',
  },
  social: {
    facebookLabel: 'Facebook',
    facebookUrl: 'https://www.facebook.com/ELITEMUSCLEWORX',
    instagramLabel: 'Instagram',
    instagramHandle: '@elitemuscleworx',
    instagramUrl: 'https://www.instagram.com/elitemuscleworx/',
  },
  vagaro: {
    generalBooking: 'https://www.vagaro.com/elitemuscleworx/services',
    allTreatments: 'https://www.vagaro.com/elitemuscleworx/services',
    /** Update these three if direct Vagaro deep-link tabs are confirmed later */
    packages: 'https://www.vagaro.com/elitemuscleworx/services',
    giftCards: 'https://www.vagaro.com/elitemuscleworx/services',
    reviewsListing: 'https://www.vagaro.com/elitemuscleworx/services',
    therapists: {
      'sara-ward': 'https://www.vagaro.com/elitemuscleworx/services',
      'christine-mccuen': 'https://www.vagaro.com/elitemuscleworx/services',
      'alexis-sherwood': 'https://www.vagaro.com/elitemuscleworx/services',
      'rachel-formy-duval': 'https://www.vagaro.com/elitemuscleworx/services',
    } as Record<string, string>,
    treatments: {
      'performance-therapy': 'https://www.vagaro.com/elitemuscleworx/services',
      'medical-therapeutic': 'https://www.vagaro.com/elitemuscleworx/services',
      'tmj-jaw-therapy': 'https://www.vagaro.com/elitemuscleworx/services',
      'targeted-neuromuscular': 'https://www.vagaro.com/elitemuscleworx/services',
      'teenage-athlete': 'https://www.vagaro.com/elitemuscleworx/services',
      'prenatal-massage': 'https://www.vagaro.com/elitemuscleworx/services',
    } as Record<string, string>,
  } satisfies VagaroLinksConfig,
  serviceAreas: [
    'Rockledge',
    'Viera East',
    'Viera West',
    'Melbourne',
    'Cocoa',
    'Merritt Island',
    'Suntree',
    'Brevard County',
    "Florida's Space Coast",
  ],
  amenities: [
    'Free parking',
    'Wi-Fi available',
    'Walk-ins welcome, subject to availability',
    'Kid-friendly environment',
    'Online appointment booking',
  ],
  hoursProvisional: [
    { day: 'Monday', time: '7:00 AM – 8:00 PM' },
    { day: 'Tuesday', time: '7:00 AM – 8:00 PM' },
    { day: 'Wednesday', time: '7:00 AM – 3:00 PM' },
    { day: 'Thursday', time: '7:00 AM – 7:00 PM' },
    { day: 'Friday', time: '7:00 AM – 3:00 PM' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: '9:00 AM – 8:00 PM' },
  ],
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Our Team', href: '#team' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gift Cards', href: '#gifts' },
  { label: 'Contact', href: '#location' },
];

export interface ServiceTier {
  duration: string;
  price: string;
}

export interface TreatmentItem {
  id: string;
  title: string;
  description: string;
  durationSummary: string;
  startingPrice: string;
  pricePrefix?: string;
  tiers: ServiceTier[];
  focusAreas?: string[];
  ctaLabel: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const CONSULTATION_SERVICE = {
  id: 'consultation-call',
  title: '15 Minute Consultation Call',
  duration: '15 Minutes',
  price: '$0.00',
  description:
    'A complimentary personalized call to discuss your pain points, set long-term treatment goals, or plan a customized recovery program before your first visit.',
  ctaLabel: 'Book Free Consultation',
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'performance-therapy',
    title: 'Performance Therapy',
    description:
      'Designed for athletes and active individuals to improve mobility, reduce muscular restrictions, accelerate recovery, and correct movement dysfunction.',
    durationSummary: '60 · 90 · 120 min',
    startingPrice: '$120',
    pricePrefix: 'From',
    tiers: [
      { duration: '60 min', price: '$120' },
      { duration: '90 min', price: '$160' },
      { duration: '120 min', price: '$200' },
    ],
    focusAreas: ['Mobility & Recovery', 'Injury Prevention'],
    ctaLabel: 'Book now',
    featured: true,
    image: MEDIA_ASSETS.treatmentPerformance,
    imageAlt: 'Therapist performing targeted performance therapy on upper shoulder and back muscles',
  },
  {
    id: 'medical-therapeutic',
    title: 'Medical Massage',
    description:
      'Corrective, results-driven neuromuscular, trigger point, and deep tissue therapy focused on resolving chronic pain and dysfunction at its source.',
    durationSummary: '60 · 90 · 120 min',
    startingPrice: '$120',
    pricePrefix: 'From',
    tiers: [
      { duration: '60 min', price: '$120' },
      { duration: '90 min', price: '$160' },
      { duration: '120 min', price: '$200' },
    ],
    focusAreas: ['Chronic Pain', 'Postural & Rotator Cuff'],
    ctaLabel: 'Book now',
    featured: true,
    image: MEDIA_ASSETS.heroTherapy,
    imageAlt: 'Therapeutic medical massage session addressing upper back and shoulder dysfunction',
  },
  {
    id: 'tmj-jaw-therapy',
    title: 'TMJ & Jaw Dysfunction Therapy',
    description:
      'Specialized neuromuscular care targeting jaw pain, clicking, clenching, headaches, ear pressure, and restricted jaw movement. Intraoral work with consent.',
    durationSummary: '30 · 60 min',
    startingPrice: '$75',
    pricePrefix: 'From',
    tiers: [
      { duration: '30 min', price: '$75' },
      { duration: '60 min', price: '$120' },
    ],
    focusAreas: ['Jaw & Craniofacial', 'Headaches & Clenching'],
    ctaLabel: 'Book now',
    featured: true,
    image: MEDIA_ASSETS.treatmentDeepTissue,
    imageAlt: 'Precision neuromuscular therapy for jaw, neck, and upper cervical muscular tension',
  },
  {
    id: 'targeted-neuromuscular',
    title: 'Targeted Neuromuscular Therapy',
    description:
      'A clinically structured 30-minute session addressing one primary problem area with precision for flare-ups, migraines, neck pain, or localized injury care.',
    durationSummary: '30 min',
    startingPrice: '$75',
    pricePrefix: 'Starting at',
    tiers: [{ duration: '30 min', price: '$75' }],
    focusAreas: ['Migraines & Neck', 'Acute Flare-Ups'],
    ctaLabel: 'Book now',
    featured: true,
    image: MEDIA_ASSETS.treatmentSports,
    imageAlt: 'Focused neuromuscular therapy targeting localized muscular tension',
  },
  {
    id: 'teenage-athlete',
    title: 'Teenage Athlete Massage',
    description:
      'Focused therapy designed for young athletes to promote muscle relaxation, improve flexibility, speed recovery, and help reduce injury risk.',
    durationSummary: '30 min',
    startingPrice: '$60',
    pricePrefix: 'Starting at',
    tiers: [{ duration: '30 min', price: '$60' }],
    focusAreas: ['Youth Sports Recovery', 'Flexibility'],
    ctaLabel: 'Book now',
    featured: true,
    image: MEDIA_ASSETS.aboutRoom,
    imageAlt: 'Private therapeutic treatment room prepared for teenage athlete massage',
  },
  {
    id: 'prenatal-massage',
    title: 'Prenatal Massage',
    description:
      'Therapeutic bodywork tailored to pregnancy—supporting low back comfort, sciatic relief, circulation, hip balance, and carpal tunnel symptoms with proper positioning.',
    durationSummary: '60 min',
    startingPrice: '$120',
    pricePrefix: '60 min',
    tiers: [{ duration: '60 min', price: '$120' }],
    focusAreas: ['Maternal Comfort', 'Low Back & Sciatic'],
    ctaLabel: 'Book now',
    featured: true,
    image: MEDIA_ASSETS.clinicInterior,
    imageAlt: 'Calm, welcoming clinic environment prepared for prenatal therapeutic massage',
  },
];

export interface AudienceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const WHO_WE_HELP: AudienceItem[] = [
  {
    id: 'athletes',
    index: '01',
    title: 'Athletes & Active Individuals',
    description: 'Support athletic recovery, mobility and active lifestyles.',
    image: MEDIA_ASSETS.treatmentSports,
    imageAlt: 'Lower-leg sports recovery massage for active runners and athletes',
  },
  {
    id: 'chronic-tension',
    index: '02',
    title: 'Chronic Muscle Tension',
    description:
      'Personalized treatments focused on persistent areas of muscular tension and discomfort.',
    image: MEDIA_ASSETS.treatmentDeepTissue,
    imageAlt: 'Focused deep tissue work relieving persistent muscular tension',
  },
  {
    id: 'injury-recovery',
    index: '03',
    title: 'Injury Recovery',
    description:
      'Targeted massage therapy supporting recovery following physical strain or injury, when appropriate.',
    image: MEDIA_ASSETS.heroTherapy,
    imageAlt: 'Controlled shoulder and upper back recovery massage treatment',
  },
  {
    id: 'everyday-movement',
    index: '04',
    title: 'Everyday Movement & Wellness',
    description: 'Care designed around the physical demands of daily life.',
    image: MEDIA_ASSETS.aboutRoom,
    imageAlt: 'Calm, professional therapy room supporting everyday mobility and wellness',
  },
];

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Precision Over Routine',
    description:
      'Focused treatments tailored to individual areas of muscular tension and discomfort.',
  },
  {
    number: '02',
    title: 'A Personalized Approach',
    description: "Sessions designed around each client's needs, goals and comfort.",
  },
  {
    number: '03',
    title: 'Knowledge & Expertise',
    description:
      'A skilled team committed to professional therapeutic massage and personalized care.',
  },
  {
    number: '04',
    title: 'Care That Listens',
    description: 'An environment where clients feel heard, respected and supported.',
  },
];

export interface TherapistProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  portraitSrc: string;
  featured?: boolean;
  quote?: string;
  bio: string;
  focusNote: string;
  confirmationNote?: string;
  ctaLabel: string;
}

export const THERAPISTS: TherapistProfile[] = [
  {
    id: 'sara-ward',
    name: 'Sara Ward',
    initials: 'SW',
    role: 'Owner & Principal Therapist',
    portraitSrc: MEDIA_ASSETS.therapistSara,
    featured: true,
    quote:
      'Treatments are not a luxury; they are an essential investment in your well-being and success.',
    bio: 'Founder and principal therapist leading Elite Muscleworx with a commitment to focused, individualized therapeutic massage and performance recovery in Rockledge.',
    focusNote: 'Approved biography & specializations pending confirmation',
    ctaLabel: 'Book with Sara',
  },
  {
    id: 'christine-mccuen',
    name: 'Christine McCuen',
    initials: 'CM',
    role: 'Massage Therapist',
    portraitSrc: MEDIA_ASSETS.therapistChristine,
    bio: 'Committed to attentive, goal-oriented therapeutic care supporting clients navigating persistent muscular discomfort and recovery.',
    focusNote: 'Approved biography & specializations pending confirmation',
    ctaLabel: 'Book with Christine',
  },
  {
    id: 'alexis-sherwood',
    name: 'Alexis Sherwood',
    initials: 'AS',
    role: 'Massage Therapist',
    portraitSrc: MEDIA_ASSETS.therapistAlexis,
    bio: 'Brings skilled hands-on technique and a warm, welcoming presence tailored to each client’s comfort and session goals.',
    focusNote: 'Approved biography & specializations pending confirmation',
    ctaLabel: 'Book with Alexis',
  },
  {
    id: 'rachel-formy-duval',
    name: 'Rachel Formy Duval',
    initials: 'RF',
    role: 'Massage Therapist',
    portraitSrc: MEDIA_ASSETS.therapistRachel,
    bio: 'Focused on individualized bodywork designed around tension relief, mobility, and client comfort.',
    focusNote: 'Approved biography & specializations pending confirmation',
    confirmationNote: 'Current team membership pending confirmation',
    ctaLabel: 'Book with Rachel',
  },
];

export interface BookingStep {
  number: string;
  title: string;
  description: string;
}

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: '01',
    title: 'Choose Your Treatment',
    description:
      'Explore available treatments and select the service that aligns with your goals.',
  },
  {
    number: '02',
    title: 'Find Your Therapist & Time',
    description:
      'Select your preferred therapist and an available appointment through the existing Vagaro booking system.',
  },
  {
    number: '03',
    title: 'Begin Your Recovery Journey',
    description: 'Visit Elite Muscleworx for your personalized massage therapy session.',
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  source: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    quote:
      'I highly recommend Christine for anyone dealing with chronic pain or pain from an injury. She is very knowledgeable and it is clear that she cares about helping people feel better and heal, I am very happy that I found Muscleworx.',
    author: 'Sean S.',
    source: 'Verified Vagaro Review',
  },
  {
    id: 'review-2',
    quote:
      'Sara is the best! If you’re in need of a deep, effective massage, she’s the one to see. Highly recommend!!',
    author: 'John C.',
    source: 'Verified Vagaro Review',
  },
  {
    id: 'review-3',
    quote: 'She is amazing! Listens well and understands how to treat the body!',
    author: 'Mark C.',
    source: 'Verified Vagaro Review',
  },
  {
    id: 'review-4',
    quote:
      'Very attentive and friendly! Alexis is highly skilled and has a great personality making for a fun and engaging session!',
    author: 'Shayda S.',
    source: 'Verified Vagaro Review',
  },
  {
    id: 'review-5',
    quote: 'I felt so relaxed after the treatment. She does a great job!',
    author: 'Jewell D.',
    source: 'Verified Vagaro Review',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
  linkLabel?: string;
  linkPolicy?: PolicyKey;
}

export type PolicyKey = 'privacy' | 'accessibility' | 'cancellation' | 'terms';

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What makes Elite Muscleworx different from a traditional massage spa?',
    answer: [
      'Elite Muscleworx focuses on personalized therapeutic massage, performance therapy and targeted recovery treatments, with sessions designed around individual needs and goals.',
    ],
  },
  {
    id: 'faq-2',
    question: 'Which treatment should I book?',
    answer: [
      'Explore the available treatments or contact the team for guidance on selecting an appropriate service.',
    ],
  },
  {
    id: 'faq-3',
    question: 'What should I expect during my first appointment?',
    answer: [
      'Your therapist will discuss your individual needs, areas of discomfort and treatment goals to help determine an appropriate approach.',
      'Exact first-visit intake details should be confirmed with the clinic prior to publication.',
    ],
  },
  {
    id: 'faq-4',
    question: 'Do you offer sports massage and injury recovery treatments?',
    answer: [
      'Elite Muscleworx focuses on high-performance sports massage and therapeutic recovery support. Contact the team to discuss your individual circumstances.',
    ],
  },
  {
    id: 'faq-5',
    question: 'Can I choose my preferred therapist?',
    answer: [
      'Yes. Clients can select an available therapist through the Vagaro booking system, subject to service availability.',
    ],
  },
  {
    id: 'faq-6',
    question: 'Do you accept walk-ins?',
    answer: [
      'Walk-ins are welcome, subject to therapist availability. Booking in advance is recommended.',
    ],
  },
  {
    id: 'faq-7',
    question: 'Can I purchase a gift card?',
    answer: [
      "Yes. Gift cards are available through the business's existing gift card purchasing system.",
    ],
  },
  {
    id: 'faq-8',
    question: 'What is your appointment cancellation policy?',
    answer: [
      "Elite Muscleworx requires at least 24 hours' notice for cancellations or rescheduling.",
      "Appointments canceled or rescheduled with less than 24 hours' notice incur a $50 cancellation fee. No-shows are charged the full cost of the scheduled service.",
      'A valid credit or debit card is required to secure appointments.',
    ],
    linkLabel: 'View full cancellation policy',
    linkPolicy: 'cancellation',
  },
  {
    id: 'faq-9',
    question: 'Where are you located?',
    answer: [
      'Elite Muscleworx is located at 1203 Admiralty Boulevard, Rockledge, FL 32955, serving Rockledge and surrounding communities throughout Brevard County.',
    ],
  },
];

export const POLICIES: Record<PolicyKey, { title: string; paragraphs: string[] }> = {
  cancellation: {
    title: 'Cancellation Policy',
    paragraphs: [
      "Elite Muscleworx requires at least 24 hours' notice for cancellations or rescheduling so that reserved treatment times can be offered to other clients.",
      "Appointments canceled or rescheduled with less than 24 hours' notice incur a $50 cancellation fee.",
      'No-shows are charged the full cost of the scheduled service.',
      'A valid credit or debit card is required to secure appointments through the Vagaro booking system.',
      'To reschedule or cancel an upcoming visit, manage your appointment directly in Vagaro or call (321) 345-3141.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Elite Muscleworx respects your privacy. This website does not collect payment card details or sensitive medical intake forms directly.',
      'Appointment scheduling, payments, and client intake are managed securely through the existing Vagaro platform in accordance with Vagaro’s privacy and security practices.',
      'Contact links open your preferred phone or email client directly. For privacy inquiries, reach out to elitemuscleworx@gmail.com.',
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    paragraphs: [
      'Elite Muscleworx strives to provide an accessible digital experience targeting WCAG 2.2 AA guidelines, including high color contrast, visible keyboard focus indicators, descriptive alternative text, and reduced-motion support.',
      'If you encounter any barrier while using this website or need assistance booking an appointment, please call (321) 345-3141 or email elitemuscleworx@gmail.com.',
    ],
  },
  terms: {
    title: 'Website Terms',
    paragraphs: [
      'Information on this website is provided for general service discovery and does not constitute medical advice or guaranteed treatment outcomes.',
      'Massage Establishment License #MM44901. Services, therapist availability, and pricing are confirmed inside the official Vagaro booking system prior to appointment completion.',
      'Please review current policies and service details directly with Elite Muscleworx before finalizing any booking.',
    ],
  },
};

export interface BookingIntent {
  label: string;
  category: 'general' | 'treatment' | 'therapist' | 'packages' | 'gift-cards' | 'reviews';
  targetUrl?: string;
  note?: string;
}

/**
 * Privacy-conscious conversion hook placeholder.
 * Intentionally avoids sending treatment details, health concerns, or PII to ad platforms.
 */
export function recordConversionIntent(eventName: string): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(
      new CustomEvent('emw:conversion', {
        detail: { eventName, timestamp: Date.now() },
      })
    );
  }
}
