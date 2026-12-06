export const OFFICIAL_URLS = {
  home: 'https://lateethwhitening.co.uk/',
  contact: 'https://lateethwhitening.co.uk/contact-us/',
  about: 'https://lateethwhitening.co.uk/about-us/',
  popularQuestions: 'https://lateethwhitening.co.uk/popular-question/',
  whyHurt: 'https://lateethwhitening.co.uk/why-does-pro-white-hurt/',
  prices: 'https://lateethwhitening.co.uk/teeth-whitening-price/',
  afterDentalWork:
    'https://lateethwhitening.co.uk/can-i-get-teeth-whitening-after-dental-work/',
  gumHealth:
    'https://lateethwhitening.co.uk/teeth-whitening-for-gum-disease-or-receding-gums/',
} as const;

export const LOGO_URL =
  'https://lateethwhitening.co.uk/wp-content/uploads/2020/03/lateeth-logo.jpg';

export const CONTACT_EMAIL = 'info@lateethwhitening.co.uk';

export const HERO_IMAGE =
  '/src/assets/images/hero_confident_smile_1796549642579.jpg';
export const ABOUT_IMAGE =
  '/src/assets/images/about_home_whitening_session_1796549643479.jpg';
export const PROCESS_IMAGE =
  '/src/assets/images/process_smile_consultation_1796549642559.jpg';

export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
  external?: boolean;
}

export const SERVICE_NAV_ITEMS: NavDropdownItem[] = [
  {
    label: 'At-Home Laser Whitening',
    description: 'Professional mobile whitening delivered to your door',
    href: '#about',
  },
  {
    label: '5-Step Treatment Process',
    description: 'How our 60-minute LED laser whitening works',
    href: '#treatment-process',
  },
  {
    label: 'Why Choose Us',
    description: 'Qualified UK specialists and pro-grade equipment',
    href: '#why-choose-us',
  },
  {
    label: 'Teeth Whitening Prices',
    description: 'Upfront transparent pricing with no hidden costs',
    href: OFFICIAL_URLS.prices,
    external: true,
  },
];

export const GUIDE_NAV_ITEMS: NavDropdownItem[] = [
  {
    label: 'Popular Questions & FAQs',
    description: 'Answers about mobile appointments and results',
    href: OFFICIAL_URLS.popularQuestions,
    external: true,
  },
  {
    label: 'Understanding Sensitivity',
    description: 'Why whitening can cause mild sensitivity and how we protect teeth',
    href: OFFICIAL_URLS.whyHurt,
    external: true,
  },
  {
    label: 'Whitening After Dental Work',
    description: 'Guidance for crowns, veneers, and existing fillings',
    href: OFFICIAL_URLS.afterDentalWork,
    external: true,
  },
  {
    label: 'Gum Disease & Receding Gums',
    description: 'Gentle precautions for sensitive or receding gums',
    href: OFFICIAL_URLS.gumHealth,
    external: true,
  },
];

export const HERO_HIGHLIGHTS = [
  {
    metric: '60 Mins',
    label: 'Session Duration',
    detail: 'Noticeable stain removal in one visit',
  },
  {
    metric: '1 Visit',
    label: 'At-Home Delivery',
    detail: 'Specialists travel directly to your home',
  },
  {
    metric: '0 Damage',
    label: 'Enamel-Safe Care',
    detail: 'No drilling and protective gum barrier',
  },
  {
    metric: '100% Clear',
    label: 'Upfront Pricing',
    detail: 'The price we quote is the price you pay',
  },
] as const;

export interface BenefitItem {
  index: string;
  title: string;
  summary: string;
  featured?: boolean;
}

export const WHY_CHOOSE_ITEMS: BenefitItem[] = [
  {
    index: '01',
    title: 'Results-Driven From Session One',
    summary:
      'Combine our experienced specialists with state-of-the-art laser LED whitening to achieve visible brightness from your very first session.',
    featured: true,
  },
  {
    index: '02',
    title: 'No Judgement, No Pressure',
    summary:
      'Just sensible, honest advice and a friendly UK team focused on helping you feel comfortable and confident in your own home.',
  },
  {
    index: '03',
    title: 'Pro-Grade LED Equipment',
    summary:
      'We never compromise on hardware—using professional-grade LED dental lamps, soft mouth trays, and controlled whitening gel systems.',
  },
  {
    index: '04',
    title: 'Proven UK Track Record',
    summary:
      'Gain peace of mind knowing we have helped hundreds of satisfied customers across England achieve a whiter, cleaner smile without fuss.',
  },
  {
    index: '05',
    title: 'Convenient Home Scheduling',
    summary:
      'Flexible appointment windows designed to fit around work, family life, weddings, job interviews, and upcoming events.',
  },
  {
    index: '06',
    title: 'Best Price, No Hidden Costs',
    summary:
      'Complete clarity before we begin. The price we quote is the price you pay, with zero unexpected add-ons on the day.',
    featured: true,
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  shortTitle: string;
  description: string;
  durationHint: string;
}

export const TREATMENT_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'First Appointment & Shade Match',
    shortTitle: 'Shade Match',
    description:
      'Your specialist arrives at your home, matches the current shade of your teeth using a clinical shade guide, and explains each stage of the procedure clearly.',
    durationHint: 'Consultation',
  },
  {
    step: '02',
    title: 'Soft Tissue Gum Protection',
    shortTitle: 'Gum Guard',
    description:
      'A protective rubber barrier is carefully placed around your gums to shield soft oral tissues before any whitening gel is applied.',
    durationHint: 'Protection',
  },
  {
    step: '03',
    title: 'Professional Whitening Gel Application',
    shortTitle: 'Gel Application',
    description:
      'A controlled layer of professional-grade whitening gel is applied evenly across the natural tooth surfaces.',
    durationHint: 'Preparation',
  },
  {
    step: '04',
    title: 'Blue LED Laser Activation',
    shortTitle: 'Laser Activation',
    description:
      'Our pro-grade LED dental light source activates the gel to gently break down deep-set stains from tea, coffee, red wine, and smoking.',
    durationHint: 'Light Activation',
  },
  {
    step: '05',
    title: 'Flash Your New Natural Smile',
    shortTitle: 'Final Reveal',
    description:
      'Enjoy a visibly whiter, natural-looking smile in as little as 60 minutes, complete with tailored post-treatment aftercare advice.',
    durationHint: 'Under 60 Mins',
  },
];

export type RegionKey = 'all' | 'home-counties' | 'midlands' | 'east-south';

export interface ServiceCounty {
  county: string;
  region: Exclude<RegionKey, 'all'>;
  towns: string[];
}

export const SERVICE_AREAS: ServiceCounty[] = [
  {
    county: 'Bedfordshire',
    region: 'home-counties',
    towns: ['Bedford', 'Luton'],
  },
  {
    county: 'Berkshire',
    region: 'home-counties',
    towns: ['Bracknell', 'Maidenhead', 'Reading', 'Slough', 'Windsor'],
  },
  {
    county: 'Buckinghamshire',
    region: 'home-counties',
    towns: ['Aylesbury', 'High Wycombe', 'Milton Keynes'],
  },
  {
    county: 'Hertfordshire',
    region: 'home-counties',
    towns: ['St Albans'],
  },
  {
    county: 'Oxfordshire',
    region: 'home-counties',
    towns: ['County-wide Mobile Coverage'],
  },
  {
    county: 'Middlesex & Surrey',
    region: 'home-counties',
    towns: ['Regional Home Visits'],
  },
  {
    county: 'Midlands',
    region: 'midlands',
    towns: [
      'Birmingham',
      'Wolverhampton',
      'Tamworth',
      'Cannock',
      'Castle Bromwich',
      'Kings Norton',
    ],
  },
  {
    county: 'Northamptonshire',
    region: 'midlands',
    towns: [
      'Northampton',
      'Corby',
      'Banbury',
      'Kettering',
      'Wellingborough',
      'Rushden',
      'Daventry',
      'Brackley',
    ],
  },
  {
    county: 'Warwickshire',
    region: 'midlands',
    towns: ['Coventry', 'Leamington Spa'],
  },
  {
    county: 'Leicestershire',
    region: 'midlands',
    towns: ['Leicester'],
  },
  {
    county: 'Nottinghamshire',
    region: 'midlands',
    towns: ['Nottingham'],
  },
  {
    county: 'Hampshire',
    region: 'east-south',
    towns: ['Southampton', 'Basingstoke', 'Portsmouth'],
  },
  {
    county: 'Cambridgeshire',
    region: 'east-south',
    towns: ['Cambridge', 'Peterborough', 'St Neots'],
  },
  {
    county: 'Essex',
    region: 'east-south',
    towns: ['Colchester'],
  },
  {
    county: 'Sussex',
    region: 'east-south',
    towns: ['Worthing'],
  },
];

export const REGION_TABS: { key: RegionKey; label: string }[] = [
  {key: 'all', label: 'All Regions'},
  {key: 'home-counties', label: 'Home Counties & Surrey'},
  {key: 'midlands', label: 'Midlands & Northants'},
  {key: 'east-south', label: 'South & East England'},
];

export interface FaqItem {
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does at-home laser teeth whitening work?',
    answer:
      'A qualified LA Teeth Whitening specialist brings our mobile LED whitening system directly to your home. After matching your initial shade and placing a protective barrier around your gums, we apply a professional whitening gel activated by a dental LED lamp to lift deep stains in around 60 minutes.',
    linkLabel: 'View Popular Questions',
    linkHref: OFFICIAL_URLS.popularQuestions,
  },
  {
    question: 'Is the treatment safe and does it damage tooth enamel?',
    answer:
      'Our laser whitening procedure is 100% safe, with no drilling, no enamel damage, and no lengthy downtime. A protective barrier shields your gums throughout the session so you leave with a clean, natural-looking brighter smile.',
  },
  {
    question: 'Does laser teeth whitening hurt or cause sensitivity?',
    answer:
      'Most clients experience a painless, relaxed appointment. Because harsh over-the-counter strips are avoided and soft tissues are protected by a gum barrier, irritation is minimised. Temporary mild sensitivity can occasionally occur depending on individual tooth sensitivity.',
    linkLabel: 'Read: Why Does Pro White Hurt?',
    linkHref: OFFICIAL_URLS.whyHurt,
  },
  {
    question: 'Can I get teeth whitening if I have dental work such as crowns or fillings?',
    answer:
      'Professional whitening gel brightens natural tooth enamel and does not alter the shade of artificial restorations like crowns, veneers, or composite fillings. Your specialist assesses your dental work during consultation so your final shade looks balanced and natural.',
    linkLabel: 'Read: Whitening After Dental Work',
    linkHref: OFFICIAL_URLS.afterDentalWork,
  },
  {
    question: 'What if I have gum disease or receding gums?',
    answer:
      'If gums are actively inflamed or bleeding, it is best to let them heal first. For stable or receding gums, extra care—such as low-heat light activation, gentle formulations, and thorough barrier protection—helps keep exposed areas comfortable.',
    linkLabel: 'Read: Gum Disease & Receding Gums Guide',
    linkHref: OFFICIAL_URLS.gumHealth,
  },
  {
    question: 'How much does LA Teeth Whitening cost and are there hidden fees?',
    answer:
      'We believe in straightforward, transparent pricing—the price we quote is the price you pay, with no hidden travel or equipment fees. Full package details are available on our official Teeth Whitening Prices page.',
    linkLabel: 'See Full Teeth Whitening Prices',
    linkHref: OFFICIAL_URLS.prices,
  },
];

export const SPECIALIST_GUIDES = [
  {
    title: 'Understanding Sensitivity During Whitening',
    summary:
      'Learn what causes temporary tooth sensitivity during cosmetic whitening and how controlled gel placement and protective barriers keep sessions comfortable.',
    href: OFFICIAL_URLS.whyHurt,
    linkText: 'Read sensitivity guide',
  },
  {
    title: 'Teeth Whitening After Dental Work',
    summary:
      'Understand how laser whitening interacts with natural enamel versus crowns, fillings, or veneers so you know what to expect before booking.',
    href: OFFICIAL_URLS.afterDentalWork,
    linkText: 'Read dental work guide',
  },
  {
    title: 'Whitening With Gum Disease or Receding Gums',
    summary:
      'Find out when to wait for active gum irritation to settle and what protective precautions specialists take for stable receding gums.',
    href: OFFICIAL_URLS.gumHealth,
    linkText: 'Read gum health guide',
  },
];

export const SERVICE_PROMISES = [
  'Visible improvement after just one home visit',
  'A relaxed, professional experience in the comfort of your own space',
  'Experienced whitening specialists who come directly to you',
  'Transparent pricing with no hidden fees — ever',
  'Post-treatment aftercare advice to help maintain your bright white smile',
];
