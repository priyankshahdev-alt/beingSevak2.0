// Shared content for the "What We Do" mission pages.
// Each mission page renders the same layout (see components/MissionPage.jsx)
// so every mission feels part of one family while keeping its own story.

export const MISSION_TESTIMONIALS = [
  {
    quote:
      'Being Sevak is doing incredible work for visually impaired and needy families. Proud to support this mission.',
    name: 'Riya Sharma',
    role: 'Donor since 2021',
  },
  {
    quote:
      'Transparent work, genuine impact, and a wonderful team dedicated to helping people with dignity.',
    name: 'Rahul Mehta',
    role: 'CSR Partner',
  },
  {
    quote:
      'Every donation creates real change. The team shows you exactly where your contribution goes.',
    name: 'Anjali Verma',
    role: 'Monthly Donor',
  },
];

export const MISSION_PAGES = {
  annapurna: {
    key: 'annapurna',
    name: 'Mission Annapurna',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246231/Beingsevak/images/opt/hj.webp',
      alt: 'Volunteers distributing food kits to families',
      paragraph:
        'A humanitarian initiative working to end hunger and malnutrition among underprivileged children, visually impaired individuals and low-income families across India.',
      stats: [
        { value: '102K+', label: 'Annapurna kits' },
        { value: '12K+', label: 'Meals distributed' },
      ],
    },
    stats: [
      { value: '102K+', label: 'Annapurna Kits' },
      { value: '12K+', label: 'Meals Distributed' },
      { value: '4', label: 'Food Programmes' },
    ],
    about: {
      eyebrow: 'About the mission',
      title: 'Feeding Families. Empowering Communities.',
      text: 'From dry ration kits to freshly cooked meals, Mission Annapurna reaches the people who need it most - with dignity, consistency and care. Every kit and every plate is a promise that no one has to face hunger alone.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246286/Beingsevak/images/rasoi.webp',
      imageAlt: 'Community kitchen preparing meals',
      badge: { value: '102K+', label: 'kits delivered' },
      features: [
        {
          icon: 'fa-basket-shopping',
          title: 'Annapurna Kit Distribution',
          text: 'Essential ration kits that keep a family secure for weeks.',
        },
        {
          icon: 'fa-cookie-bite',
          title: 'Snack Distribution',
          text: 'Nutritious snacks that bring a smile to children in need.',
        },
        {
          icon: 'fa-utensils',
          title: 'Meals for Persons with Disabilities',
          text: 'Fresh, hygienic meals for visually impaired and disabled individuals.',
        },
        {
          icon: 'fa-bread-slice',
          title: 'Roti Drive',
          text: 'Daily fresh rotis so no child or family sleeps hungry.',
        },
      ],
    },
    gallery: {
      eyebrow: 'On the ground',
      title: 'Moments of hope & humanity',
      text: 'A glimpse of the kitchens, kits and volunteers behind Mission Annapurna.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246286/Beingsevak/images/rasoi.webp', alt: 'Community kitchen' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246188/Beingsevak/images/opt/a3.webp', alt: 'Food distribution drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246264/Beingsevak/images/opt/snackKit.webp', alt: 'Snack kits for children' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246290/Beingsevak/images/rotidrive.webp', alt: 'Roti drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246192/Beingsevak/images/opt/annapurna_1.webp', alt: 'Annapurna kit distribution' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246231/Beingsevak/images/opt/hj.webp', alt: 'Volunteers with food supplies' },
      ],
    },
    cta: {
      tag: 'Mission Annapurna',
      title: 'Nourishing Lives, Spreading Hope',
      text: 'Support food distribution initiatives so that no family sleeps hungry and everyone receives a nutritious meal.',
    },
  },

  vidhya: {
    key: 'vidhya',
    name: 'Mission Vidhya',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246314/Beingsevak/images/v1-ca1f06.webp',
      alt: 'Children learning together',
      paragraph:
        'Education and skill development for underprivileged children and visually impaired individuals - from school kits and AI classes to BPO training and mentorship.',
      stats: [
        { value: '12K+', label: 'Students helped' },
        { value: '150+', label: 'Education drives' },
      ],
    },
    stats: [
      { value: '10,000+', label: 'Educational Kits' },
      { value: '150+', label: 'Education Drives' },
      { value: '50+', label: 'Communities Reached' },
    ],
    about: {
      eyebrow: 'About the programme',
      title: 'Building Future Through Education',
      text: 'Our mission is to empower children from financially weak backgrounds with quality education support. From notebooks and school kits to awareness programmes and mentorship, we aim to create equal opportunities for every child.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246314/Beingsevak/images/v2.webp',
      imageAlt: 'Children with school kits',
      badge: { value: '10,000+', label: 'kits distributed' },
      features: [
        {
          icon: 'fa-book',
          title: 'School Kits',
          text: 'School bags, notebooks and stationery for a confident start.',
        },
        {
          icon: 'fa-graduation-cap',
          title: 'Learning Support',
          text: 'Helping children continue and complete quality education.',
        },
        {
          icon: 'fa-laptop-code',
          title: 'AI & Computer Classes',
          text: 'Digital skills that open doors to modern careers.',
        },
        {
          icon: 'fa-headset',
          title: 'BPO Training',
          text: 'Career training that builds independence for visually impaired youth.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Moments of hope & education',
      text: 'Classrooms, kits and celebrations from the communities we serve.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246274/Beingsevak/images/opt/v3.webp', alt: 'Students in class' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246274/Beingsevak/images/opt/v4.webp', alt: 'Education programme' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246315/Beingsevak/images/V5.webp', alt: 'Children with learning material' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246315/Beingsevak/images/v6.webp', alt: 'School kit distribution' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246274/Beingsevak/images/opt/v7.webp', alt: 'Community education drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246314/Beingsevak/images/v1-ca1f06.webp', alt: 'Children learning together' },
      ],
    },
    cta: {
      tag: 'Support a child',
      title: 'Help Us Continue This Educational Mission',
      text: 'Your donation helps children receive books, school kits and access to learning opportunities that change the course of their lives.',
    },
  },

  aurat: {
    key: 'aurat',
    name: 'Mission Aurat',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246091/Beingsevak/images/aurat7.webp',
      alt: 'Women at a community empowerment session',
      paragraph:
        'Uplifting women through menstrual hygiene, education, skill development, healthcare awareness and self-reliance - building stronger families and empowered communities.',
      stats: [
        { value: '15K+', label: 'Women supported' },
        { value: '120+', label: 'Awareness drives' },
      ],
    },
    stats: [
      { value: '15K+', label: 'Women Supported' },
      { value: '500+', label: 'Training Sessions' },
      { value: '20+', label: 'Communities Reached' },
    ],
    about: {
      eyebrow: 'About Aurat',
      title: 'Supporting Women With Dignity & Opportunity',
      text: 'Aurat focuses on helping women become independent and confident through education, awareness campaigns, vocational training and community support. We believe every woman deserves health, dignity and the freedom to choose her own future.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246091/Beingsevak/images/aurat6.webp',
      imageAlt: 'Women at an empowerment workshop',
      badge: { value: '15K+', label: 'women supported' },
      features: [
        {
          icon: 'fa-book-open',
          title: 'Education',
          text: 'Encouraging girls and women towards learning opportunities.',
        },
        {
          icon: 'fa-sewing-machine',
          title: 'Skill Training',
          text: 'Practical training that creates sustainable livelihoods.',
        },
        {
          icon: 'fa-heart-pulse',
          title: 'Health Support',
          text: 'Menstrual hygiene, healthcare awareness and hygiene initiatives.',
        },
        {
          icon: 'fa-hand-holding-heart',
          title: 'Self Reliance',
          text: 'Building confidence and financial independence.',
        },
      ],
    },
    story: {
      eyebrow: 'Special initiative',
      title: 'Safe Feeding Spaces For Mothers & Babies',
      text: 'Our Baby Feeding Project creates safe, comfortable and private feeding spaces where mothers can care for their babies in public places - with hygiene and proper support.',
      images: ['https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246225/Beingsevak/images/opt/g1.webp', 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246204/Beingsevak/images/opt/aurat4.webp', 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246203/Beingsevak/images/opt/aurat3.webp'],
      points: [
        'Clean and safe baby feeding rooms',
        'Support for mothers in public places',
        'Hygienic, private care environment',
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Moments of empowerment',
      text: 'Together we create opportunities, confidence and hope for women through community initiatives.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246202/Beingsevak/images/opt/aurat1.webp', alt: 'Awareness drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246203/Beingsevak/images/opt/aurat2.webp', alt: 'Women support programme' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246203/Beingsevak/images/opt/aurat3.webp', alt: 'Skill training session' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246204/Beingsevak/images/opt/aurat4.webp', alt: 'Community care' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246204/Beingsevak/images/opt/auratImpact.webp', alt: 'Mission Aurat impact' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246091/Beingsevak/images/aurat7.webp', alt: 'Women empowerment' },
      ],
    },
    cta: {
      tag: 'Mission Aurat',
      title: 'Empower Her, Empower Society',
      text: 'Help women gain education, skills, healthcare and opportunities to lead independent, dignified lives.',
    },
  },

  bezubaan: {
    key: 'bezubaan',
    name: 'Mission Bezubaan',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246207/Beingsevak/images/opt/b1.webp',
      alt: 'Street dog being cared for',
      paragraph:
        'Feeding, rescuing, sheltering and providing medical care to street animals, giving voiceless companions a safer, healthier and happier life.',
      stats: [
        { value: '5,000+', label: 'Animals fed' },
        { value: '24/7', label: 'Care support' },
      ],
    },
    stats: [
      { value: '10K+', label: 'Meals Served' },
      { value: '1,000+', label: 'Animals Helped' },
      { value: '50+', label: 'Rescue Drives' },
    ],
    about: {
      eyebrow: 'About Bezubaan',
      title: 'Compassion For Every Silent Soul',
      text: 'Mission Bezubaan works to provide nutrition, safety and medical support for stray animals living on the streets. Our goal is a kinder, more caring world for voiceless companions - one meal, one rescue, one second chance at a time.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246096/Beingsevak/images/b2.webp',
      imageAlt: 'Stray dog being fed',
      badge: { value: '1,000+', label: 'animals helped' },
      features: [
        {
          icon: 'fa-bowl-food',
          title: 'Daily Feeding',
          text: 'Nutritious meals and clean water for hungry street animals.',
        },
        {
          icon: 'fa-kit-medical',
          title: 'Medical Care',
          text: 'Emergency treatment and healthcare support for injured animals.',
        },
        {
          icon: 'fa-truck-medical',
          title: 'Rescue Support',
          text: 'Helping injured and abandoned animals reach safety.',
        },
        {
          icon: 'fa-house-chimney',
          title: 'Safe Shelter',
          text: 'Warmth, care and protection for animals in need.',
        },
      ],
    },
    story: {
      eyebrow: 'Paw Care Center, Goregaon',
      title: 'A Dedicated Home For Stray Dogs',
      text: 'We have opened a dedicated Paw Care Center in Goregaon to support and protect stray dogs in need. Our centre provides safe shelter, food and proper care for abandoned and homeless dogs, giving every paw love, protection and a second chance at life.',
      images: ['https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246217/Beingsevak/images/opt/dog1.webp', 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246207/Beingsevak/images/opt/b4.webp', 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246209/Beingsevak/images/opt/b5.webp'],
      points: [
        'Safe shelter for rescued dogs',
        'Treatment for injured animals',
        'Food and regular care support',
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Moments of love & care',
      text: 'Feeding drives, rescues and quiet acts of kindness from our team and volunteers.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246096/Beingsevak/images/b2.webp', alt: 'Feeding a street dog' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246207/Beingsevak/images/opt/b3.webp', alt: 'Rescue drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246207/Beingsevak/images/opt/b4.webp', alt: 'Paw care centre' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246209/Beingsevak/images/opt/b5.webp', alt: 'Animal care' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246210/Beingsevak/images/opt/b6.webp', alt: 'Street animal support' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246209/Beingsevak/images/opt/b7.webp', alt: 'Compassion in action' },
      ],
    },
    cta: {
      tag: 'Mission Bezubaan',
      title: 'Speak For Those Who Cannot Speak',
      text: 'Our mission is to protect and care for stray and voiceless animals with food, medical support, shelter and love.',
    },
  },

  atmanirbhar: {
    key: 'atmanirbhar',
    name: 'Mission Atmanirbhar',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246277/Beingsevak/images/opt/wqe.webp',
      alt: 'Skill training session',
      paragraph:
        'Empowering individuals with skill training, self-employment support and livelihood programmes, so every person can build a self-reliant future.',
      stats: [
        { value: '5K+', label: 'Lives improved' },
        { value: '200+', label: 'Training programmes' },
      ],
    },
    stats: [
      { value: '200+', label: 'Training Programmes' },
      { value: '5K+', label: 'Lives Improved' },
      { value: '50+', label: 'Communities' },
    ],
    about: {
      eyebrow: 'About the initiative',
      title: 'Empowering People For A Better Future',
      text: 'We support skill development, self-employment training and awareness programmes that help individuals become financially independent. From Rozgaar Booths and Tools of Life to tricycles and blind sticks, we help people overcome challenges and build brighter futures.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246087/Beingsevak/images/at6.webp',
      imageAlt: 'Skill development workshop',
      badge: { value: '5K+', label: 'lives improved' },
      features: [
        {
          icon: 'fa-toolbox',
          title: 'Skill Development',
          text: 'Practical training programmes built around real jobs.',
        },
        {
          icon: 'fa-briefcase',
          title: 'Employment Support',
          text: 'Helping people find sustainable and dignified work.',
        },
        {
          icon: 'fa-store',
          title: 'Entrepreneurship',
          text: 'Encouraging small businesses and self-employment.',
        },
        {
          icon: 'fa-bullhorn',
          title: 'Awareness',
          text: 'Spreading financial literacy and community confidence.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Programme highlights',
      title: 'Moments of empowerment',
      text: 'Empowering individuals with opportunity, confidence and hope.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246086/Beingsevak/images/at1.webp', alt: 'Awareness drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246200/Beingsevak/images/opt/at3.webp', alt: 'Skill training' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246087/Beingsevak/images/at5.webp', alt: 'Empowering together' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246276/Beingsevak/images/opt/wh1.webp', alt: 'Wheelchair support' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246067/Beingsevak/images/2a1.webp', alt: 'Community care' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246087/Beingsevak/images/at6.webp', alt: 'Training workshop' },
      ],
    },
    cta: {
      tag: 'Mission Atmanirbhar',
      title: 'Empowering Lives Through Self-Reliance',
      text: 'Help individuals and families become self-reliant through skill development, livelihood support, education and sustainable opportunities.',
    },
  },

  arogya: {
    key: 'arogya',
    name: 'Mission Arogya',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246252/Beingsevak/images/opt/pe.webp',
      alt: 'Healthcare support for a patient',
      paragraph:
        'Healthcare support, medical assistance, emergency aid and wellness initiatives for underprivileged communities, because every life matters and every life deserves care.',
      stats: [
        { value: 'Camps', label: 'Free health check-ups' },
        { value: 'Dialysis', label: 'Patient support' },
      ],
    },
    stats: [
      { value: 'Camps', label: 'Free Health Check-ups' },
      { value: 'Dialysis', label: 'Treatment Support' },
      { value: 'Surgery', label: 'Critical Care Aid' },
    ],
    about: {
      eyebrow: 'About the mission',
      title: 'Helping Patients With Care & Emergency Support',
      text: 'Our mission supports heart patients, children and elderly people during medical emergencies, hospital treatment and critical healthcare situations - with compassion, dignity and practical help for families who cannot afford care.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246319/Beingsevak/images/vision4.webp',
      imageAlt: 'Healthcare support programme',
      badge: { value: '80G', label: 'tax-exempt giving' },
      features: [
        {
          icon: 'fa-heart-pulse',
          title: 'Heart Patient Help',
          text: 'Emergency medical assistance for heart patients.',
        },
        {
          icon: 'fa-child-reaching',
          title: 'Child Healthcare',
          text: 'Helping small children receive proper hospital treatment.',
        },
        {
          icon: 'fa-person-cane',
          title: 'Old Age Support',
          text: 'Healthcare help for elderly people in need.',
        },
        {
          icon: 'fa-hospital',
          title: 'Hospital Assistance',
          text: 'Support with treatment, medicines and hospital costs.',
        },
      ],
    },
    initiatives: {
      eyebrow: 'Beyond healthcare',
      title: 'How We Help Schools & Colleges',
      text: 'Cleaner, healthier learning environments for students and staff.',
      cards: [
        {
          icon: 'fa-toilet',
          title: 'Washroom Renovation',
          text: 'We renovate old school and college toilets to provide clean, safe and hygienic facilities for students.',
        },
        {
          icon: 'fa-droplet',
          title: 'Clean Water Filters',
          text: 'Installing drinking water filters so students and staff have safe, healthy water every day.',
        },
        {
          icon: 'fa-sink',
          title: 'Kitchen & Wash Basins',
          text: 'Building kitchens, wash basins and hygiene areas for better cleanliness and student wellbeing.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Moments of support & care',
      text: 'Medical camps, patient support and the people behind Mission Arogya.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246319/Beingsevak/images/vision4.webp', alt: 'Healthcare camp' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246319/Beingsevak/images/vision5.webp', alt: 'Medical support' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246319/Beingsevak/images/vision6.webp', alt: 'Patient care' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246276/Beingsevak/images/opt/vision7.webp', alt: 'Community health drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246233/Beingsevak/images/opt/i.webp', alt: 'Mission Arogya in action' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246252/Beingsevak/images/opt/pe.webp', alt: 'Healthcare support' },
      ],
    },
    cta: {
      tag: 'Mission Arogya',
      title: 'Health Is The True Wealth',
      text: 'Your donation provides healthcare, medical support and wellness services to underprivileged communities across India.',
    },
  },

  ecoWarriors: {
    key: 'ecoWarriors',
    name: 'Mission Eco-Warriors',
    hero: {
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246219/Beingsevak/images/opt/eco-main.webp',
      alt: 'Tree plantation drive',
      paragraph:
        'Protecting our environment through tree plantation, bottle crusher initiatives, cleanliness drives, water conservation and plastic-free campaigns.',
      stats: [
        { value: '25+', label: 'Machines installed' },
        { value: '10K+', label: 'Bottles recycled' },
      ],
    },
    stats: [
      { value: '25+', label: 'Machines Installed' },
      { value: '10K+', label: 'Bottles Recycled' },
      { value: '15+', label: 'Metro Stations' },
    ],
    about: {
      eyebrow: 'About the mission',
      title: 'Every Tree Counts. Every Action Matters.',
      text: 'Mission Eco-Warriors is committed to reducing pollution, preserving natural resources and building a cleaner, greener planet. We plant trees in schools, public spaces and urban neighbourhoods, and we take recycling and waste awareness directly to communities.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246220/Beingsevak/images/opt/eco5.webp',
      imageAlt: 'Tree plantation activity',
      badge: { value: '500+', label: 'trees planted' },
      features: [
        {
          icon: 'fa-tree',
          title: 'Tree Plantation',
          text: 'Greening schools, villages and public spaces.',
        },
        {
          icon: 'fa-broom',
          title: 'Cleanliness Drives',
          text: 'Community clean-ups that keep neighbourhoods healthy.',
        },
        {
          icon: 'fa-droplet',
          title: 'Water Conservation',
          text: 'Protecting local water sources and reducing waste.',
        },
        {
          icon: 'fa-recycle',
          title: 'Plastic-Free Campaigns',
          text: 'Bottle crushers, recycling drives and awareness.',
        },
      ],
    },
    story: {
      eyebrow: 'Tree plantation',
      title: 'Growing A Greener Tomorrow',
      text: 'Every tree planted is a step toward reducing pollution, conserving biodiversity and spreading environmental awareness. Together, we inspire communities to care for the planet and build a cleaner tomorrow.',
      images: ['https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246271/Beingsevak/images/opt/tree1.webp', 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246311/Beingsevak/images/tree2.jpg', 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246311/Beingsevak/images/tree3.webp'],
      points: ['500+ trees planted', '20+ volunteer teams', '15+ communities reached'],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Our activities',
      text: 'Plantation drives, recycling initiatives and clean-up days across the city.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246220/Beingsevak/images/opt/eco5.webp', alt: 'Plantation drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246219/Beingsevak/images/opt/eco3.webp', alt: 'Cleanliness drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246219/Beingsevak/images/opt/eco2.webp', alt: 'Community activity' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246221/Beingsevak/images/opt/eco7.webp', alt: 'Green initiative' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246220/Beingsevak/images/opt/eco66.webp', alt: 'Volunteers at work' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246220/Beingsevak/images/opt/eco44.webp', alt: 'Eco Warriors team' },
      ],
    },
    cta: {
      tag: 'Mission Eco-Warriors',
      title: 'Fight Today For A Greener Tomorrow',
      text: 'Join the Eco Warriors movement to protect nature through tree plantation, waste management, recycling awareness and climate action.',
    },
  },

  beach: {
    key: 'beach',
    name: 'Mission Beach Sevak',
    hero: {
      kicker: 'Beach Sevak Initiative',
      titleLines: [
        [{ t: 'Clean Beaches, Safe Oceans,' }],
        [{ t: 'Safer Future', b: true }],
      ],
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246210/Beingsevak/images/opt/beach1.webp',
      alt: 'Volunteers cleaning a beach',
      paragraph:
        'Beach Sevak focuses on cleaning coastal areas, protecting marine life and spreading awareness about ocean waste, one shoreline at a time.',
      stats: [
        { value: '120+', label: 'Clean drives' },
        { value: '5T+', label: 'Waste removed' },
      ],
    },
    stats: [
      { value: '120+', label: 'Clean Drives' },
      { value: '5T+', label: 'Waste Removed' },
      { value: '500+', label: 'Volunteers' },
    ],
    about: {
      eyebrow: 'About the mission',
      title: 'Protect Our Beaches, Protect Our Future',
      text: 'Our volunteers clear plastic and waste from beaches, segregate what can be recycled and talk to coastal communities about marine life. Clean shores mean safer oceans, healthier wildlife and better places for everyone to live and visit.',
      image: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246099/Beingsevak/images/beach2.webp',
      imageAlt: 'Beach clean-up volunteers',
      badge: { value: '5T+', label: 'waste removed' },
      features: [
        {
          icon: 'fa-umbrella-beach',
          title: 'Coastal Clean-ups',
          text: 'Regular drive teams clearing plastic from beaches.',
        },
        {
          icon: 'fa-fish',
          title: 'Marine Life Protection',
          text: 'Reducing ocean waste that harms marine animals.',
        },
        {
          icon: 'fa-arrows-rotate',
          title: 'Waste Segregation',
          text: 'Sorting and recycling what our teams collect.',
        },
        {
          icon: 'fa-bullhorn',
          title: 'Awareness Drives',
          text: 'Talking to communities about cleaner coastlines.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Our activities',
      text: 'Volunteers, shorelines and the difference a clean-up day makes.',
      photos: [
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246099/Beingsevak/images/beach2.webp', alt: 'Beach clean-up' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246100/Beingsevak/images/beach3.jpg', alt: 'Coastal clean-up drive' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246100/Beingsevak/images/beach4.webp', alt: 'Volunteers on the beach' },
        { src: 'https://res.cloudinary.com/dtd7q0yi/image/upload/f_auto,q_auto/v1797246210/Beingsevak/images/opt/beach1.webp', alt: 'Clean beach' },
      ],
    },
    cta: {
      tag: 'Beach Sevak',
      title: 'Protect Our Beaches, Protect Our Future',
      text: 'Join our mission to keep beaches clean by removing plastic waste, protecting marine life and spreading awareness for a cleaner coastal environment.',
      primaryTo: '/donate',
    },
  },
};

export default MISSION_PAGES;
