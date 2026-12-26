import heroFigure from '../assets/images/hero-figure.png'
import missionPillai from '../assets/images/mission-pillai.png'
import quoteMountains from '../assets/images/quote-mountains.png'
import newsletterMountains from '../assets/images/newsletter-mountains.png'
import catMoney from '../assets/images/cat-money.png'
import catLove from '../assets/images/cat-love.png'
import catHealth from '../assets/images/cat-health.png'
import catSpirituality from '../assets/images/cat-spirituality.png'
import catProtection from '../assets/images/cat-protection.png'
import video1 from '../assets/images/video-1.png'
import video2 from '../assets/images/video-2.png'
import video3 from '../assets/images/video-3.png'
import eventsBanner from '../assets/images/events-banner.png'
import event1 from '../assets/images/event-1.png'
import event2 from '../assets/images/event-2.png'
import event3 from '../assets/images/event-3.png'
import meditationWealth from '../assets/images/meditation-wealth.png'
import meditationHealing from '../assets/images/meditation-healing.png'
import meditationKarma from '../assets/images/meditation-karma.png'
import meditationMiracles from '../assets/images/meditation-miracles.png'
import course1 from '../assets/images/course-1.png'
import course2 from '../assets/images/course-2.png'
import course3 from '../assets/images/course-3.png'
import course4 from '../assets/images/course-4.png'
import blog1 from '../assets/images/blog-1.png'
import blog2 from '../assets/images/blog-2.png'
import blog3 from '../assets/images/blog-3.png'
import blog4 from '../assets/images/blog-4.png'
import testimonialAvatar from '../assets/images/testimonial-avatar.png'

export const IMAGES = {
  heroFigure,
  missionPillai,
  quoteMountains,
  newsletterMountains,
  eventsBanner,
  testimonialAvatar,
}

export const NAV_ITEMS = [
  {
    label: 'ABOUT',
    hasDropdown: true,
    eyebrow: 'FOUNDER & PHILOSOPHY',
    heading: 'The Science of Mind & Spirit',
    description:
      'Discover Dr. Baskaran Pillai’s global mission to unite modern neuroscience with ancient sacred sound technologies.',
    featured: {
      title: "Dr. Pillai's Mission",
      subtitle: 'Read the founder’s vision & humanitarian work',
      image: missionPillai,
      href: '#mission',
    },
    items: [
      { label: 'Dr. Pillai’s Biography', desc: 'Spiritual Scientist & World Thought Leader', href: '#mission' },
      { label: 'MindScience Philosophy', desc: 'Bridging science and contemplative wisdom', href: '#mission' },
      { label: 'Our Mission', desc: 'Alleviating human pain and suffering', href: '#mission' },
      { label: 'Student Experiences', desc: 'Real transformations across the globe', href: '#testimonials' },
    ],
  },
  {
    label: 'TEACHINGS',
    hasDropdown: true,
    eyebrow: 'CORE TECHNOLOGIES',
    heading: 'Sacred Sound & Consciousness',
    description:
      'Explore time-tested methodologies crafted to elevate intelligence, focus, and daily manifestation.',
    featured: {
      title: 'Awakening Superintelligence',
      subtitle: 'Explore the 18-minute mind science series',
      image: video1,
      href: '#videos',
    },
    items: [
      { label: 'Phonemic Intelligence', desc: 'Syllable-based brain awakening practices', href: '#videos' },
      { label: 'Sacred Sound & Mantras', desc: 'Vibrational tools for daily renewal', href: '#videos' },
      { label: 'Powertimes & Fire Labs', desc: 'Align action with celestial windows', href: '#videos' },
      { label: 'Editorial Journal', desc: 'Deep-dive essays and weekly guidance', href: '#blog' },
    ],
  },
  {
    label: 'COURSES',
    hasDropdown: true,
    eyebrow: 'PILLAI CENTER ACADEMY',
    heading: 'Guided Programs & Retreats',
    description:
      'Structured online tracks, live initiations, and immersive retreats for every dimension of your 200% life.',
    featured: {
      title: 'Divine Communication Training',
      subtitle: '6-week guided contemplative course',
      image: course3,
      href: '#courses',
    },
    items: [
      { label: 'Dr. Pillai’s Birthday Retreat 2027', desc: 'In-person & live sacred gathering', href: '#courses' },
      { label: 'New Year Initiation', desc: 'Annual online sound transmission', href: '#courses' },
      { label: 'Shift Your Timeline', desc: 'Time mastery with Kala Bhairava', href: '#courses' },
      { label: '200% Life Pathways', desc: 'Money, Love, Health, Spirituality & Protection', href: '#categories' },
    ],
  },
  {
    label: 'EVENTS & TRIPS',
    hasDropdown: true,
    eyebrow: 'LIVE & ON-DEMAND',
    heading: 'Upcoming Gatherings',
    description:
      'Join complimentary live webinars, global broadcasts, and sacred pilgrimage journeys with Dr. Pillai.',
    featured: {
      title: 'Discover the Science of Possibility',
      subtitle: 'Complimentary live webinar + study guide',
      image: event1,
      href: '#events',
    },
    items: [
      { label: 'Current Live Webinars', desc: 'Complimentary sessions with study guides', href: '#events' },
      { label: '2027 Birthday Retreat', desc: 'Reserve your place for 2027', href: '#courses' },
      { label: 'On-Demand Sessions', desc: 'Watch transformative talks anytime', href: '#events' },
      { label: 'Stay Connected Alerts', desc: 'Powertime & event email notifications', href: '#newsletter' },
    ],
  },
  {
    label: 'FREE & SPECIALS',
    hasDropdown: true,
    eyebrow: 'COMPLIMENTARY ACCESS',
    heading: 'Free Meditations & Resources',
    description:
      'Begin your daily practice at no cost with guided meditations for wealth, healing, karma removal, and miracles.',
    featured: {
      title: 'Wealth & Abundance Audio',
      subtitle: 'Complimentary guided meditation',
      image: meditationWealth,
      href: '#meditations',
    },
    items: [
      { label: 'Wealth Meditation', desc: 'Abundance & clarity guided practice', href: '#meditations' },
      { label: 'Healing Meditation', desc: 'Restorative calm & inner balance', href: '#meditations' },
      { label: 'Karma Removal', desc: 'Release & renewal sound sessions', href: '#meditations' },
      { label: 'Manifesting Miracles', desc: 'Intention, focus & Weekly Wisdom', href: '#meditations' },
    ],
  },
  { label: 'BLOG', hasDropdown: false, href: '#blog' },
  { label: 'STORE', hasDropdown: false, href: '#courses' },
]

export const HERO_SLIDES = [
  {
    eyebrow: 'FEATURED PROGRAM',
    titleLine1: 'Ultimate Divine',
    titleLine2: 'Healing Program',
    description:
      "Awaken profound physical, emotional, and spiritual restoration through Dr. Pillai's sacred sound technologies and healing transmissions.",
    primaryCta: 'EXPLORE PROGRAM',
    secondaryCta: 'WATCH OVERVIEW',
    image: heroFigure,
  },
  {
    eyebrow: 'LIVE INITIATION',
    titleLine1: "Dr. Pillai's New",
    titleLine2: 'Year Initiation 2027',
    description:
      'Align your intentions for the year ahead with guided meditations, sound transmissions, and sacred archetype blessings.',
    primaryCta: 'EXPLORE INITIATION',
    secondaryCta: 'WATCH OVERVIEW',
    image: heroFigure,
  },
  {
    eyebrow: 'GUIDED TRAINING',
    titleLine1: 'Divine Communication',
    titleLine2: 'Training',
    description:
      'Cultivate intuitive clarity and structured contemplative practices for daily inner guidance and superintelligence.',
    primaryCta: 'EXPLORE TRAINING',
    secondaryCta: 'WATCH OVERVIEW',
    image: heroFigure,
  },
  {
    eyebrow: 'TIMELINE MASTERY',
    titleLine1: 'Shift Your Timeline',
    titleLine2: 'with Kala Bhairava',
    description:
      'Master conscious time management and inner focus through ancient Vedic archetypes and sound technology.',
    primaryCta: 'EXPLORE PROGRAM',
    secondaryCta: 'WATCH OVERVIEW',
    image: heroFigure,
  },
  {
    eyebrow: '2027 RETREAT',
    titleLine1: "Dr. Pillai's",
    titleLine2: 'Birthday Retreat 2027',
    description:
      'An immersive sacred gathering focused on renewal, grace, and direct wisdom teachings with Dr. Pillai.',
    primaryCta: 'RESERVE YOUR SPOT',
    secondaryCta: 'LEARN MORE',
    image: heroFigure,
  },
  {
    eyebrow: 'COMPLIMENTARY',
    titleLine1: 'Discover the Science',
    titleLine2: 'of Possibility',
    description:
      'Experience Dr. Pillai’s foundational teachings on mind science, sound vibration, and effortless manifestation.',
    primaryCta: 'JOIN FREE WEBINAR',
    secondaryCta: 'WATCH PREVIEW',
    image: heroFigure,
  },
  {
    eyebrow: 'DAILY PRACTICE',
    titleLine1: 'Free Meditation',
    titleLine2: '& Sacred Resources',
    description:
      'Access complimentary guided audios for wealth, healing, karma removal, and manifesting miracles.',
    primaryCta: 'LISTEN NOW',
    secondaryCta: 'VIEW LIBRARY',
    image: heroFigure,
  },
]

export const LIFE_CATEGORIES = [
  { title: 'MONEY', image: catMoney, href: '#courses' },
  { title: 'LOVE', image: catLove, href: '#courses' },
  { title: 'HEALTH', image: catHealth, href: '#courses' },
  { title: 'SPIRITUALITY', image: catSpirituality, href: '#meditations' },
  { title: 'PROTECTION', image: catProtection, href: '#meditations' },
]

export const VIDEOS = [
  {
    id: 1,
    category: 'MIND SCIENCE',
    duration: '18 MIN',
    title: 'Awakening Superintelligence in Daily Life',
    image: video1,
    summary:
      'Explore how subtle sound vibrations activate dormant brain centers for heightened clarity, creativity, and decision-making.',
  },
  {
    id: 2,
    category: 'MANTRA PRACTICE',
    duration: '12 MIN',
    title: 'The Science of Phonemic Sound & Mantra',
    image: video2,
    summary:
      'Learn how specific syllable combinations dissolve entrenched thought patterns and reprogram subconscious habits.',
  },
  {
    id: 3,
    category: 'VEDIC RITUALS',
    duration: '24 MIN',
    title: 'Understanding Sacred Fire Labs & Powertimes',
    image: video3,
    summary:
      'Discover how celestial alignments and fire ceremonies amplify intention and accelerate spiritual transformation.',
  },
]

export const CURRENT_EVENTS = [
  {
    id: 1,
    title: 'Discover the Science of Possibility',
    description: 'Complimentary webinar with Dr. Pillai and manifestation study guide.',
    image: event1,
    date: 'Live Broadcast · Free Registration',
  },
  {
    id: 2,
    title: 'Discover the Science of Possibility',
    description: 'Complimentary webinar with Dr. Pillai and manifestation study guide.',
    image: event2,
    date: 'On-Demand Session · Free Access',
  },
  {
    id: 3,
    title: 'Discover the Science of Possibility',
    description: 'Complimentary webinar with Dr. Pillai and manifestation study guide.',
    image: event3,
    date: 'Guided Audio + Study Guide',
  },
]

export const MEDITATIONS = [
  {
    id: 1,
    eyebrow: 'ABUNDANCE & CLARITY',
    title: 'Wealth',
    image: meditationWealth,
  },
  {
    id: 2,
    eyebrow: 'RESTORATIVE CALM',
    title: 'Healing',
    image: meditationHealing,
  },
  {
    id: 3,
    eyebrow: 'RELEASE & RENEWAL',
    title: 'Karma Removal',
    image: meditationKarma,
  },
  {
    id: 4,
    eyebrow: 'INTENTION & FOCUS',
    title: 'Manifesting Miracles',
    image: meditationMiracles,
  },
]

export const ACADEMY_COURSES = [
  [
    {
      id: 1,
      eyebrow: '2027 RETREAT',
      badge: 'In-Person & Live',
      title: "Dr. Pillai’s Birthday Retreat 2027",
      description: 'An immersive sacred gathering focused on renewal, grace, and direct wisdom teachings.',
      image: course1,
    },
    {
      id: 2,
      eyebrow: 'LIVE INITIATION',
      badge: 'Online Event',
      title: "Dr. Pillai’s New Year Initiation",
      description: 'Align your intentions for the year ahead with guided meditations and sound transmissions.',
      image: course2,
    },
    {
      id: 3,
      eyebrow: 'GUIDED TRAINING',
      badge: '6-Week Course',
      title: 'Divine Communication Training',
      description: 'Cultivate intuitive clarity and structured contemplative practices for daily guidance.',
      image: course3,
    },
    {
      id: 4,
      eyebrow: 'TIMELINE MASTERY',
      badge: 'Self-Paced',
      title: 'Shift Your Timeline with Kala Bhairava',
      description: 'Master conscious time management and inner focus through ancient archetypes.',
      image: course4,
    },
  ],
  [
    {
      id: 5,
      eyebrow: 'HEALING TRANSMISSION',
      badge: '6-Week Intensive',
      title: 'Ultimate Divine Healing Program',
      description: 'Awaken profound physical, emotional, and spiritual restoration through sacred sound technologies.',
      image: course3,
    },
    {
      id: 6,
      eyebrow: 'PROSPERITY ARCHETYPE',
      badge: 'Self-Paced',
      title: 'Ganesha: Remover of Obstacles',
      description: 'Clear unseen blockages and align with auspicious new beginnings through daily sound rituals.',
      image: course4,
    },
    {
      id: 7,
      eyebrow: 'FOUNDATIONS',
      badge: 'Academy Track',
      title: 'Phonemic Intelligence Mastery',
      description: 'Explore Dr. Pillai’s signature sound methodology for brain awakening and cognitive renewal.',
      image: course1,
    },
    {
      id: 8,
      eyebrow: 'CONSCIOUSNESS LAB',
      badge: 'Live Coaching',
      title: 'Mystery School: Light Body',
      description: 'Deepen your meditation practice with weekly live group sessions and structured contemplations.',
      image: course2,
    },
  ],
]

export const BLOG_POSTS = [
  {
    id: 1,
    meta: '6 WKS · LIVE',
    title: "Dr. Pillai’s New Year Initiation",
    description: 'Sound meditations and weekly live guidance for intentional renewal.',
    image: blog1,
  },
  {
    id: 2,
    meta: '4 WKS · SELF-PACED',
    title: 'Divine Communication Training',
    description: 'Structured listening practices for intuitive clarity and stillness.',
    image: blog2,
  },
  {
    id: 3,
    meta: '8 WKS · MASTERY',
    title: 'Shift Your Timeline with Kala Bhairava',
    description: 'Time-mastery and focus rituals rooted in classical teachings.',
    image: blog3,
  },
  {
    id: 4,
    meta: '6 WKS · GUIDED',
    title: 'Ultimate Divine Healing Program',
    description: 'Restorative breathwork and sound practices for daily calm.',
    image: blog4,
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Catherine Laurent',
    role: 'Executive Advisor · Geneva',
    avatar: testimonialAvatar,
    quote:
      '“Pillai Center Academy gave me a grounded, intellectually rigorous framework for meditation. Within six months, both my leadership clarity and personal peace transformed.”',
  },
  {
    id: 2,
    name: 'Dr. Anand Krishnan',
    role: 'Neuroscientist · Boston',
    avatar: testimonialAvatar,
    quote:
      '“Dr. Pillai’s approach to phonemic sound bridges contemplative tradition and cognitive clarity in a way that feels immediately practical in everyday life.”',
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Creative Director · London',
    avatar: testimonialAvatar,
    quote:
      '“The daily mantra practices and powertime guidance brought structure, calm, and remarkable focus to both my creative projects and personal wellbeing.”',
  },
]

export const FOOTER_COLUMNS = [
  {
    heading: 'PROGRAMS',
    links: [
      'New Year Initiation 2027',
      'Birthday 2027 Retreat',
      'Divine Communication',
      'Shift Your Timeline',
    ],
  },
  {
    heading: 'SERVICES',
    links: [
      'Fire Labs',
      'Remedy Packages',
      'Mantra Writing',
      '2026 Astro Calendar',
    ],
  },
  {
    heading: 'NEED HELP?',
    links: [
      'Contact Us',
      'FAQ',
      'Careers',
      'Privacy & Terms',
    ],
  },
  {
    heading: 'CONNECT',
    links: [
      'YouTube',
      'Pillai Center Podcast',
      'Weekly Wisdom',
    ],
  },
]
