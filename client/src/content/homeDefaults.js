/**
 * Current Home page content, used as:
 * - the seed for the `pages` row (server/db/import-site.mjs)
 * - the public fallback when the database is unavailable
 *
 * Keep this in sync with the design; editing happens in /admin after import.
 */

const CLOUDINARY_IMAGES =
  'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/Beingsevak/images';

const partnerLogos = [
  ...Array.from({ length: 10 }, (_, i) => `${CLOUDINARY_IMAGES}/${i + 1}`),
  ...Array.from({ length: 15 }, (_, i) => `${CLOUDINARY_IMAGES}/${i + 11}`),
];

export const HOME_DEFAULTS = {
  hero: {
    slides: [
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246229/Beingsevak/images/opt/hero1.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246227/Beingsevak/images/opt/h2new.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246230/Beingsevak/images/opt/hero3.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246237/Beingsevak/images/opt/j2.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246230/Beingsevak/images/opt/hero5.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246230/Beingsevak/images/opt/hero6.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246225/Beingsevak/images/opt/g2.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246231/Beingsevak/images/opt/hero8.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246235/Beingsevak/images/opt/j1.webp', alt: '' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246237/Beingsevak/images/opt/j3.webp', alt: '' },
    ],
  },

  about: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246190/Beingsevak/images/opt/about1.webp',
    title: 'About Being Sevak Charitable Trust',
    body: 'Being Sevak Charitable Trust is a national non-profit organization serving society since 2015 through healthcare, education, women empowerment, vocational training, and child development, inspired by the vision of "Sevak Bano" and selfless service.',
    visionTitle: 'Our Vision',
    visionText: 'To create a world where visually impaired, underprivileged children and education',
    missionTitle: 'Our Mission',
    missionText: 'To empower and uplift the lives of visually impaired individuals livelihood',
    cta: { label: 'Read More', to: '/about' },
  },

  impactTicker: {
    items: [
      { number: '180000+', label: 'Mid-Day Meals', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246061/Beingsevak/images/09.webp' },
      { number: '2500+', label: 'Medical Relief', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246060/Beingsevak/images/03.webp' },
      { number: '40000+', label: 'Eye Care', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246060/Beingsevak/images/02.webp' },
      { number: '650000+', label: 'Annapurna Kits', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246060/Beingsevak/images/04.webp' },
      { number: '195000+', label: 'Vidhya Kits', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246060/Beingsevak/images/05.webp' },
      { number: '125000+', label: 'Mission Aurat', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246060/Beingsevak/images/06.webp' },
      { number: '3500+', label: 'Mission Bezubaan', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246060/Beingsevak/images/07.webp' },
      { number: '1200+', label: 'Digital Education', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246061/Beingsevak/images/08.webp' },
    ],
  },

  education: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246162/Beingsevak/images/m1.webp',
    amount: '1,250',
    amountNote: 'a month keeps a child in school',
    title: 'Help Us Transform',
    accent: "a Child's Life",
    lead: 'Nourishing lives through every meal and ration kit, because no child should have to choose between a full plate and a classroom.',
    giveTitle: "Sponsor a child's schooling",
    giveText: 'Your support gives education, hope and a brighter future to a child who needs it most.',
    primaryLabel: 'Give Now',
    primaryTo: '/donate',
    secondaryLabel: 'Explore Mission Vidhya',
    secondaryTo: '/mission-vidhya',
  },

  eyeHealth: {
    image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246223/Beingsevak/images/opt/eye.webp',
    title: 'Protecting Vision With Compassion',
    text: 'Being Sevak Charitable Trust believes prevention is better than cure. Through eye screenings, spectacles and cataract surgeries, we help thousands restore better eyesight.',
    stats: [
      { value: 9225, label: 'Eye Screenings' },
      { value: 5156, label: 'People Refracted' },
      { value: 4389, label: 'Spectacles Dispensed' },
      { value: 767, label: 'Cataract Surgeries' },
    ],
    ctaLabel: 'Donate Now',
    ctaTo: '/donate',
  },

  urgentAppeals: {
    items: [
      {
        title: 'Mission Annapurna',
        blurb: 'Dry Ration Kit, Mid-Day Meal and Snacks Kit. Meals with care.',
        progress: '78%',
        funded: '78% Funded',
        raised: '₹2,34,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246266/Beingsevak/images/opt/sss.webp',
        to: '/mission-annapurna',
      },
      {
        title: 'Mission Vidhya',
        blurb: 'Digital Education Center, Writing Pad Distribution and Stationery Kit Distribution.',
        progress: '55%',
        funded: '55% Funded',
        raised: '₹1,12,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246275/Beingsevak/images/opt/vidhya-1.webp',
        to: '/mission-vidhya',
      },
      {
        title: 'Medical Emergency',
        blurb: 'Financial aid for critical treatments, surgeries and emergency care.',
        progress: '91%',
        funded: '91% Funded',
        raised: '₹3,08,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246272/Beingsevak/images/opt/uy.webp',
        to: '/mission-wellness',
      },
      {
        title: 'Mission Atmanirbhar',
        blurb: 'Empowering lives through livelihood support and essential assistive tools.',
        progress: '63%',
        funded: '63% Funded',
        raised: '₹1,74,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246188/Beingsevak/images/opt/Aatmnirbhar-1.webp',
        to: '/mission-atmanirbhar',
      },
    ],
  },

  stories: {
    items: [
      {
        title: 'Rozgaar Booth',
        category: 'Livelihood & Empowerment',
        description: 'Creating opportunities for people to build independent, dignified lives.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246254/Beingsevak/images/opt/q1.webp',
        path: '/impact/rozgaar-booth',
      },
      {
        title: 'Baby Feeding Centre',
        category: 'Mother & Child Care',
        description: 'Making public spaces more supportive for mothers and their little ones.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246234/Beingsevak/images/opt/i6.webp',
        path: '/impact/baby-feeding',
      },
      {
        title: 'Tricycle To Lifecycle',
        category: 'Accessibility & Independence',
        description: 'Helping people move forward with greater freedom and independence.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246207/Beingsevak/images/opt/b1.webp',
        path: '/impact/tricycle',
      },
      {
        title: 'Sewing Machine Distribution',
        category: 'Skills & Self-Employment',
        description: 'Supporting livelihoods through practical tools and new opportunities.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246234/Beingsevak/images/opt/i9.webp',
        path: '/impact/sewing-machine',
      },
      {
        title: 'Flour Mill Distribution',
        category: 'Livelihood Support',
        description: 'Helping families take steps towards sustainable self-employment.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246224/Beingsevak/images/opt/floormill.webp',
        path: '/impact/flour-mill',
      },
      {
        title: 'Medical Support',
        category: 'Healthcare & Wellness',
        description: 'Extending a helping hand to people facing medical challenges.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246233/Beingsevak/images/opt/i5.webp',
        path: '/impact/emergency-medical',
      },
      {
        title: 'Health To Hygiene',
        category: 'Health & Hygiene',
        description: 'Promoting better hygiene and healthier communities through meaningful action.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246252/Beingsevak/images/opt/PO2.webp',
        path: '/impact/health-to-hygiene',
      },
      {
        title: 'Sanitary Pad Vending Machine',
        category: "Women's Health",
        description: 'Improving access to essential menstrual hygiene products.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246233/Beingsevak/images/opt/i1.webp',
        path: '/impact/sanitary-pad',
      },
      {
        title: 'Dialysis Centre',
        category: 'Medical Care',
        description: 'Supporting access to essential treatment for people in need.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246234/Beingsevak/images/opt/imdv4.webp',
        path: '/impact/dialysis-center',
      },
      {
        title: 'Bottle Crusher Machine',
        category: 'Environment & Sustainability',
        description: 'Encouraging responsible recycling and cleaner public spaces.',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246233/Beingsevak/images/opt/i2.webp',
        path: '/impact/bottle-crusher',
      },
    ],
  },

  mostNeeded: {
    items: [
      {
        title: 'Mission Bezubaan',
        text: 'Animal feeding support, paw care services, and Pedigree distribution.',
        progress: '78%',
        funded: '78% Funded',
        raised: '₹2,34,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246191/Beingsevak/images/opt/Animal.webp',
        to: '/mission-bezubaan',
      },
      {
        title: 'Project H2',
        text: 'Clean water and washroom facilities for schools.',
        progress: '55%',
        funded: '55% Funded',
        raised: '₹1,12,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246227/Beingsevak/images/opt/h2img.webp',
        to: '/mission-wellness',
      },
      {
        title: 'Baby Feeding Booth',
        text: 'Safe and hygienic baby feeding booths for mothers and child care in government hospitals.',
        progress: '91%',
        funded: '91% Funded',
        raised: '₹3,08,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246210/Beingsevak/images/opt/babyFeedig.webp',
        to: '/mission-aurat',
      },
      {
        title: 'Sevak Niwas',
        text: 'provides housing, care and dignity to visually impaired individuals and families in need.',
        progress: '63%',
        funded: '63% Funded',
        raised: '₹1,74,000 raised',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246295/Beingsevak/images/sevakniwas.webp',
        to: '/sevak-nivash',
      },
    ],
  },

  celebrityNotes: {
    items: [
      {
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246216/Beingsevak/images/opt/celebritynote/sharman-black.webp',
        likes: '12K',
        comments: '265',
        message:
          'Priyank ji and his team are doing great work. I can see the courage and efforts of all of you. Keep your spirits up; we will try to reach you as much as possible.',
      },
      {
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246215/Beingsevak/images/opt/celebritynote/shankar-black.webp',
        likes: '8.4K',
        comments: '182',
        message:
          'It was inspiring to see the amazing work being done for visually impaired people. No disability will be able to stop you. Thank you very much.',
      },
      {
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/celebritynote/ghansyam-black.webp',
        likes: '6.2K',
        comments: '143',
        message:
          'Being Sevak Charitable Trust is doing very good work. I am honored to serve you. May this trust grow further and provide service in every corner of the world.',
      },
      {
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/celebritynote/anuu-black.webp',
        likes: '9.1K',
        comments: '207',
        message:
          'This is a great initiative to encourage people. Congratulations to all the recipients and the Being Sevak Charitable Trust. My best wishes to everyone involved.',
      },
      {
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/celebritynote/mandar-black.webp',
        likes: '7.3K',
        comments: '156',
        message:
          "Being Sevak's dedication to community service is truly inspiring. Proud to support this mission.",
      },
    ],
  },

  metro: {
    title: 'Installation of Bottle Crusher Machine',
    subtitle: 'Transforming Mumbai Metro Stations with Care & Community',
    lead: 'In partnership with metro authorities, Being Sevak Charitable Trust is dedicated to transforming metro stations into cleaner, safer, and more compassionate public spaces for every commuter.',
    steps: [
      {
        step: '01',
        title: 'Drop-off',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246245/Beingsevak/images/opt/metro/metro-step-1-drop-off-flat.webp',
        alt: 'Used PET bottles being fed into the metro station bottle collection machine',
        description: 'Commuters feed used PET bottles into the collection machine at the station.',
      },
      {
        step: '02',
        title: 'Crushing',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246245/Beingsevak/images/opt/metro/metro-step-2-crushing-flat.webp',
        alt: 'Plastic bottles being crushed into small fragments inside the machine',
        description: 'Plastic is shredded into small fragments ready for recycling.',
      },
      {
        step: '03',
        title: 'Finished',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246245/Beingsevak/images/opt/metro/metro-step-3-bench-flat.webp',
        alt: 'Public bench made from recycled plastic collected by commuters',
        description: 'Fragments become recycled plastic benches for public spaces.',
      },
    ],
    stats: [
      { value: '500+', label: 'Tons Recycled' },
      { value: '10+', label: 'Machines Installed' },
      { value: '50K+', label: 'Women Benefited' },
      { value: '100%', label: 'Eco-Friendly' },
    ],
    initiatives: [
      {
        title: 'Bottle Crusher Machine',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246213/Beingsevak/images/opt/bottle.webp',
        alt: 'Inauguration of the PET bottle crusher machine at a Mumbai metro station',
        blurb: '₹1,80,000 per machine, installed across metro stations.',
        cta: { label: 'DONATE NOW', to: '/impact/bottle-crusher' },
      },
      {
        title: 'Sanitary Pad Vending Machine',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246277/Beingsevak/images/opt/yy.webp',
        alt: 'Inauguration of the digital sanitary pad vending machine at a metro station',
        blurb: 'Digital hygiene access for women commuters, round the clock.',
        cta: { label: 'DONATE NOW', to: '/impact/sanitary-pad' },
      },
    ],
    pillars: [
      {
        icon: 'fa-broom',
        title: 'Cleaner Stations',
        text: 'Bottle crusher machines encourage responsible plastic disposal and turn waste management into a community movement.',
      },
      {
        icon: 'fa-hand-holding-heart',
        title: 'Women First',
        text: 'Digital sanitary pad vending machines give women commuters reliable access to hygiene products, with dignity and confidence.',
      },
      {
        icon: 'fa-city',
        title: 'People-Centric',
        text: 'Every initiative builds inclusive, people-first infrastructure that nurtures social awareness and environmental responsibility.',
      },
    ],
    ctaLabel: 'Support this initiative',
    ctaTo: '/mission-eco',
  },

  promise: {
    logo: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/logo11.webp',
    title: 'Our promise',
    accent: 'to you',
    body1:
      'Every donation you make helps us serve people with dignity, compassion, and transparency. Our mission is to bring hope, support, and positive change to communities in need through food distribution, healthcare, education, and humanitarian aid.',
    body2:
      'We believe in creating impact with honesty and care. Together, we can build a better future and spread kindness to every life we touch.',
  },

  activities: {
    items: [
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246231/Beingsevak/images/opt/Hospitalization-HealthCareIMG.webp', title: 'Hospitalization & Health Care' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246248/Beingsevak/images/opt/NewClothingDistribution.webp', title: 'New Clothing Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246214/Beingsevak/images/opt/CelebrationofNationalPrograms.webp', title: 'Celebration of National Program' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246247/Beingsevak/images/opt/MG.webp', title: 'Relief for Dialysis Patients' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246267/Beingsevak/images/opt/SwachhBharatAwarenessCampaign.webp', title: 'Swachh Bharat Awareness' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246213/Beingsevak/images/opt/BLIND.webp', title: 'Blind Widow Care' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246207/Beingsevak/images/opt/AwarenessCampaign.webp', title: 'Public Awareness' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246222/Beingsevak/images/opt/EducationFacilitiesforBlind-UnderprivilegedChildren.webp', title: 'Education for Blind & Underprivileged Children' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246260/Beingsevak/images/opt/SevakGameswithMembers.webp', title: 'Sevak Games with Members' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246260/Beingsevak/images/opt/sevakMemCard.webp', title: 'Sevak Membership Card' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246242/Beingsevak/images/opt/Matrimonial.webp', title: 'Matrimonial Program' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246232/Beingsevak/images/opt/houserepair.webp', title: 'House Repairing Activity' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246223/Beingsevak/images/opt/EyeCamp.webp', title: 'Eye Camp' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246251/Beingsevak/images/opt/Pandemic-1.webp', title: 'Pandemic Relief Support' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246216/Beingsevak/images/opt/dd.webp', title: 'Dry Ration Kit' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246195/Beingsevak/images/opt/aq.webp', title: 'Mid-Day Meal' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246263/Beingsevak/images/opt/SNACKSKit.webp', title: 'Snacks Kit Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246234/Beingsevak/images/opt/III.webp', title: 'Digital Education Centre' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246266/Beingsevak/images/opt/stationarykit.webp', title: 'Stationery Kit Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246269/Beingsevak/images/opt/tooo.webp', title: 'Rozgaar Booth' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246190/Beingsevak/images/opt/activity1.webp', title: 'Wheelchair & Tricycle Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246260/Beingsevak/images/opt/SewingMachineDistribution.webp', title: 'Sewing Machine Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246225/Beingsevak/images/opt/FlourMillDistribution.webp', title: 'Flour Mill Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246259/Beingsevak/images/opt/SchoolRenovationProject.webp', title: 'School Renovation' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246223/Beingsevak/images/opt/FinancialAssistanceProgram.webp', title: 'Financial Assistance Program' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246228/Beingsevak/images/opt/HandwashingStationInstallation.webp', title: 'Handwashing Station' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246271/Beingsevak/images/opt/TreePlantationDrive.webp', title: 'Tree Plantation' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246213/Beingsevak/images/opt/bloodDonation.webp', title: 'Blood Donation Camp' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246213/Beingsevak/images/opt/BottleCrusherMachineInitiative.webp', title: 'Bottle Crusher Machine' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246192/Beingsevak/images/opt/AnimalFeedingCenter.webp', title: 'Animal Feeding Center' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246259/Beingsevak/images/opt/sanitarypadkit.webp', title: 'Sanitary Pad Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246233/Beingsevak/images/opt/HygieneKitDistribution.webp', title: 'Hygiene Kit Distribution' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246208/Beingsevak/images/opt/BabyCare.webp', title: 'Baby Care Center' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246216/Beingsevak/images/opt/Dialysis-Centre.webp', title: 'Dialysis Centre' },
      { image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246211/Beingsevak/images/opt/BEACHcleaning.webp', title: 'Beach Cleaning Drives' },
    ],
  },

  partners: {
    items: partnerLogos,
  },

  impactStats: {
    items: [
      {
        value: 1000000,
        label: 'Beneficiaries Reached',
        icon: 'fa-people-group',
        featured: true,
        note: 'Across 12 states and 4,500+ support programs',
      },
      { value: 20000, label: 'Women Supported', icon: 'fa-user-friends', featured: false },
      { value: 12, label: 'States Connected', icon: 'fa-map-marker-alt', featured: false },
      { value: 4500, label: 'Support Programs', icon: 'fa-hand-holding-heart', featured: false },
      { value: 300000, label: 'Supported Children', icon: 'fa-child-reaching', featured: false },
    ],
  },

  testimonials: {
    items: [
      {
        quote:
          "Supporting this NGO has been one of the most meaningful decisions of my life. Seeing smiles on children's faces and families getting support gives real happiness.",
        name: 'Riya Sharma',
        role: 'Supportive Donor',
      },
      {
        quote:
          'This organization is truly changing lives with honesty and dedication. Every donation reaches people who genuinely need help and care.',
        name: 'Rahul Mehta',
        role: 'Monthly Contributor',
      },
      {
        quote:
          'I feel proud to be connected with such a beautiful cause. The impact they create in education, food distribution, and healthcare is inspiring.',
        name: 'Neha Patel',
        role: 'Kind Heart Donor',
      },
      {
        quote:
          'Being part of this mission has been a blessing. The transparency and dedication of Being Sevak is remarkable.',
        name: 'Amit Verma',
        role: 'Proud Donor',
      },
      {
        quote:
          'I have seen the ground work they do. Every rupee is used wisely for those who truly need it.',
        name: 'Priya Singh',
        role: 'Regular Contributor',
      },
    ],
  },

  latestUpdates: {
    months: [
      { label: 'Jan 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246326/Beingsevak/latesUpdates/JAN-2026.webp' },
      { label: 'Feb 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246325/Beingsevak/latesUpdates/FEB-2026.webp' },
      { label: 'Mar 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246327/Beingsevak/latesUpdates/MARCH-2026.webp' },
      { label: 'Apr 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246325/Beingsevak/latesUpdates/APRIL-2026.webp' },
      { label: 'May 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246243/Beingsevak/images/opt/MAY.webp' },
      { label: 'Jun 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246237/Beingsevak/images/opt/JUNE.webp' },
      { label: 'Jul 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246237/Beingsevak/images/opt/JULY.webp' },
      { label: 'Aug 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246191/Beingsevak/images/opt/agust-report.webp' },
      { label: 'Sep 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246260/Beingsevak/images/opt/SEPT.webp' },
      { label: 'Oct 2026', image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246327/Beingsevak/latesUpdates/OCT.webp' },
    ],
  },

  featuredProjects: {
    items: [
      {
        name: 'Digital Education Centre',
        bio: 'Bridging the digital divide with free computer literacy and online learning access.',
        tag: 'Education',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246251/Beingsevak/images/opt/p12.webp',
        bgColor: '#1A1A1A',
      },
      {
        name: 'Physiotherapy Centre',
        bio: 'Providing free physiotherapy and rehabilitation services for those in need.',
        tag: 'Health',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246278/Beingsevak/images/opt/y1.webp',
        bgColor: '#0A192F',
      },
      {
        name: 'Blind Vivah',
        bio: 'Empowering visually impaired individuals through skill development and independent living.',
        tag: 'Empowerment',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246242/Beingsevak/images/opt/Matrimonial.webp',
        bgColor: '#2C1D11',
      },
      {
        name: 'Rasoi Ghar',
        bio: 'Providing nutritious meals to underprivileged communities with dignity and care.',
        tag: 'Food',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246255/Beingsevak/images/opt/r1.webp',
        bgColor: '#1A2E1A',
      },
      {
        name: 'Library Centre',
        bio: 'Establishing community libraries to promote reading and self-learning among underprivileged students.',
        tag: 'Education',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246239/Beingsevak/images/opt/l2.webp',
        bgColor: '#1A1A2E',
      },
      {
        name: 'Women Empowerment & Self Employment Unit',
        bio: 'Providing skill training and livelihood opportunities for women to achieve financial independence.',
        tag: 'Empowerment',
        image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246267/Beingsevak/images/opt/t2.webp',
        bgColor: '#2E1A1A',
      },
    ],
  },

  newsletter: {
    title: 'Stay',
    accent: 'Connected',
    text: 'Get updates on our projects, campaigns and impact stories',
  },
};
