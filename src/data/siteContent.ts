export const SITE_CONFIG = {
  brandName: 'Stacey M Aesthetics',
  practitionerFullName: 'Stacey-Marie Ellis',
  location: 'Chelmsford, Essex',
  directMessageUrl: 'https://www.facebook.com/profile.php?id=61595544239016',
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || 'https://stacey-m-asthetics.vercel.app',
  headerCta: {
    label: 'Contact Us',
    href: '/contact/#request',
  },
  messageCta: {
    label: 'Message Us',
    href: '/contact/#request',
  },
  secondaryCta: {
    label: 'Explore Treatments',
    href: '/treatments/',
  },
  footer: {
    location: 'Art Skin Clinic, Chelmsford',
    mapQuery: 'Art+Skin+Clinic,+Roxwell+Road,+Writtle,+Chelmsford,+CM1+3RU',
    description:
      'Personalised aesthetics and consultations with Stacey-Marie Ellis in Chelmsford.',
  },
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const HEADER_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Treatments',
    href: '/treatments/',
    children: [
      { label: 'All Treatments', href: '/treatments/' },
      { label: 'Lip Fillers', href: '/treatments/lip-fillers/' },
      { label: 'Facial Fillers', href: '/treatments/facial-fillers/' },
      {
        label: 'Lines & Wrinkles Consultation',
        href: '/contact/#lines-and-wrinkles',
      },
    ],
  },
  { label: 'Meet Stacey', href: '/meet-stacey/' },
  { label: 'Contact Us', href: '/contact/' },
];

export const FOOTER_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Treatments', href: '/treatments/' },
  { label: 'Lip Fillers', href: '/treatments/lip-fillers/' },
  { label: 'Facial Fillers', href: '/treatments/facial-fillers/' },
  { label: 'Meet Stacey', href: '/meet-stacey/' },
  { label: 'Contact Us', href: '/contact/' },
];

export interface TreatmentCardItem {
  title: string;
  body: string;
  linkLabel: string;
  href: string;
  bgImageSrc: string;
  bgImageWidth: number;
  bgImageHeight: number;
  bgObjectPosition: string;
  bgAlt: string;
}

export const TREATMENT_CARDS: TreatmentCardItem[] = [
  {
    title: 'Lip Fillers',
    body: 'Discuss subtle changes to lip shape, definition or volume, with a plan that suits your features.',
    linkLabel: 'Explore lip fillers',
    href: '/treatments/lip-fillers/',
    bgImageSrc: '/images/card-lip-fillers.jpg',
    bgImageWidth: 1000,
    bgImageHeight: 1500,
    bgObjectPosition: 'center 32%',
    bgAlt: 'Lip fillers consultation at Stacey M Aesthetics',
  },
  {
    title: 'Facial Fillers',
    body: 'Talk through options for chin and jawline definition or smile lines.',
    linkLabel: 'Explore facial fillers',
    href: '/treatments/facial-fillers/',
    bgImageSrc: '/images/card-facial-fillers.jpg',
    bgImageWidth: 1000,
    bgImageHeight: 1493,
    bgObjectPosition: 'center 46%',
    bgAlt: 'Facial fillers assessment at Stacey M Aesthetics',
  },
  {
    title: 'Lines & Wrinkles Consultation',
    body: 'Talk to Stacey about the lines that concern you and ask questions about your options.',
    linkLabel: 'About the consultation',
    href: '/contact/#lines-and-wrinkles',
    bgImageSrc: '/images/card-lines-wrinkles.jpg',
    bgImageWidth: 1000,
    bgImageHeight: 1250,
    bgObjectPosition: 'center 34%',
    bgAlt: 'Lines and wrinkles consultation at Stacey M Aesthetics',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_TRUST_STRIP = [
  'Consultation first',
  'Personalised treatment plans',
  'Natural-looking results',
];

export const HOME_STEPS = [
  {
    step: '01',
    title: 'Discuss',
    copy: 'Tell Stacey what you’d like to explore and ask any questions you have.',
  },
  {
    step: '02',
    title: 'Assess',
    copy: 'Stacey will discuss your suitability and the options relevant to your goals.',
  },
  {
    step: '03',
    title: 'Plan',
    copy: 'If there’s an option you’d like to consider, Stacey will explain what it involves and what happens next.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Do I need a consultation?',
    answer:
      'Yes. Stacey requires a consultation before treatment so you can discuss your goals, suitability and the options available to you.',
  },
  {
    question: 'Can I ask a question before booking?',
    answer:
      'Of course. Send us a message if you’d like to talk something through or are unsure where to start.',
  },
  {
    question: 'Where are appointments held?',
    answer:
      'Appointments are in Chelmsford, Essex. Stacey will confirm the location details when you arrange your appointment.',
  },
];

export const LIP_FILLER_FAQS: FaqItem[] = [
  {
    question: 'What if I’ve never had lip fillers before?',
    answer:
      'You can use the consultation to explain what you’re hoping for and ask about the process before making a decision.',
  },
  {
    question: 'How do I decide on an amount?',
    answer:
      'Discuss the look you have in mind with Stacey. She’ll assess suitability and explain what may be appropriate for your features and goals.',
  },
  {
    question: 'When will I get aftercare information?',
    answer:
      'Stacey will talk through treatment-specific aftercare and explain how to get in touch if you have concerns.',
  },
];

export const FACIAL_FILLER_AREAS = [
  {
    area: 'Chin & jawline',
    copy: 'Talk about the shape and definition you have in mind and whether treatment may suit your features.',
  },
  {
    area: 'Smile lines',
    copy: 'Discuss the folds around your mouth and whether facial filler is an option you’d like to explore.',
  },
];

export const FACIAL_FILLER_FAQS: FaqItem[] = [
  {
    question: 'Can I ask about more than one area?',
    answer:
      'Yes. Use the consultation to discuss the areas you have in mind and ask what may be appropriate for you.',
  },
  {
    question: 'Will I have treatment at my consultation?',
    answer:
      'Stacey will explain the next steps after discussing suitability and your preferences. You can take time to decide.',
  },
];
