/**
 * Defaults for the static pages that now have admin editors.
 * These are the seed values imported into `pages` and the public fallback.
 */

export const ABOUT_DEFAULTS = {
  header: 'About BSCT',
  hero: {
    titleLead: 'Serving Society',
    titleMid: 'With',
    titleAccent: 'Compassion & Dignity',
    paragraph:
      'Being Sevak Charitable Trust is a dedicated non-profit organization working since 2015 with a mission to serve humanity through compassion, care, and inclusive development. Guided by the belief of "Sevak Bano" Become a Servant of Society the organization is committed to create meaningful change in the lives of underprivileged communities, specially-abled individuals, women, and children across India.',
    buttonLabel: 'Know More',
    buttonTo: '#about',
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246190/Beingsevak/images/opt/aboutus1.webp',
    cards: [
      { value: '10+', label: 'Years of Service' },
      { value: '7', label: 'Active Missions' },
    ],
  },
  missionVision: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246190/Beingsevak/images/opt/aboutus2.webp',
    eyebrow: 'ABOUT US',
    missionTitle: 'Our Mission in',
    missionAccent: 'Action',
    missionText:
      'To empower underprivileged communities, specially-abled individuals, women, and children through education, healthcare, skill development, livelihood support, and social welfare initiatives. Being Sevak Charitable Trust is committed Is to create opportunities that promote dignity, independence, equality, and sustainable community development.',
    visionTitle: 'Our Vision in',
    visionAccent: 'Action',
    visionText:
      'To build an inclusive and compassionate society where every individual, regardless of their social or economic background, has equal access to education, healthcare, livelihood opportunities, and the right to live with dignity, confidence, and self-reliance.',
  },
  values: {
    eyebrow: 'OUR VALUES',
    title: 'What Drives Us',
    items: [
      {
        icon: 'fa-heart',
        title: 'Accountability',
        text: 'We take responsibility for every action and initiative undertaken for community welfare.',
      },
      {
        icon: 'fa-hand-holding-heart',
        title: 'Compassion & Service',
        text: 'We are committed to selfless service and to uplift lives with empathy, care, and dignity.',
      },
      {
        icon: 'fa-graduation-cap',
        title: 'Leadership',
        text: 'We inspire positive change through dedicated social leadership and community engagement.',
      },
      {
        icon: 'fa-globe-asia',
        title: 'Teamwork',
        text: 'We work together with volunteers, partners, and communities to create a greater social impact.',
      },
      {
        icon: 'fa-globe-asia',
        title: 'Innovation',
        text: 'We encourage creative and sustainable solutions to address social challenges effectively.',
      },
    ],
  },
  stats: {
    items: [
      { icon: 'fa-book-open', value: '195000+', label: 'Vidhya Kits' },
      { icon: 'fa-bread-slice', value: '180000+', label: 'Mid-Day Meal' },
      { icon: 'fa-boxes-stacked', value: '650000+', label: 'Annapurna Kits' },
      { icon: 'fa-kit-medical', value: '100000+', label: 'Covid-19 Kits' },
      { icon: 'fa-plus-circle', value: '2500+', label: 'Medical Relief' },
      { icon: 'fa-eye', value: '40000+', label: 'Eye Care' },
    ],
  },
  testimonials: {
    eyebrow: 'TESTIMONIALS',
    title: 'What People Say',
    items: [
      {
        quote:
          'Being Sevak has transformed the lives of so many in our community. Their dedication to education and nourishment is truly inspiring.',
        name: 'Priya Sharma',
        role: 'Beneficiary, Mission Vidhya',
      },
      {
        quote:
          'The mid-day meal program has ensured that no child in our area goes to school hungry. Grateful for their relentless service.',
        name: 'Rajesh Patel',
        role: 'Community Leader, Mumbai',
      },
      {
        quote:
          "As a volunteer, I've witnessed first-hand impact BSCT has on underprivileged families. A truly transparent and dedicated trust.",
        name: 'Anita Desai',
        role: 'Volunteer since 2018',
      },
    ],
  },
};

export const MISSION_VISION_DEFAULTS = {
  banner: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246229/Beingsevak/images/opt/hero1.webp',
    title: 'MISSION / VISION',
    breadcrumb: 'Mission / Vision',
  },
  mission: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246241/Beingsevak/images/opt/KIT.webp',
    title: 'Mission',
    text:
      'Empower and uplift the lives of visually impaired individuals and underprivileged children, ensuring their basic rights to education and livelihood. Through our different Mission & activities in the field of education, healthcare, and support programs, we aim to eliminate avoidable blindness, promote inclusivity, and enable all those we serve to lead lives of independence and dignity.',
  },
  values: {
    title: 'VALUES',
    items: [
      { icon: 'fa-scale-balanced', label: 'ACCOUNTABILITY' },
      { icon: 'fa-chalkboard-user', label: 'LEADERSHIP' },
      { icon: 'fa-eye', label: 'TRANSPARENCY' },
      { icon: 'fa-people-group', label: 'TEAM WORK' },
      { icon: 'fa-shapes', label: 'INNOVATION' },
    ],
  },
  vision: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246230/Beingsevak/images/opt/hero4.webp',
    title: 'Vision',
    text:
      "The NGO's vision is to create a world where visually impaired, underprivileged children, and needy individuals have access to their basic rights of livelihood and education. This vision is rooted in the belief that every individual, regardless of their circumstances or disabilities, deserves the opportunity to live a life of independence and dignity.",
  },
};
