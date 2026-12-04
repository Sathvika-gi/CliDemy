export type WorldId = 'microbes' | 'solar' | 'ev';

export const ASSETS = {
  logo: '/src/assets/images/clidemy-logo.png',
  logoIcon: '/src/assets/images/clidemy-icon.png',
  heroMeadow: '/src/assets/images/hero_storybook_meadow_1796363135477.jpg',
  riya: '/src/assets/images/character_riya_guide_1796363137994.jpg',
  riyaCutout: '/src/assets/images/character_riya_cutout.png',
  drRoot: '/src/assets/images/character_dr_root_1796363137382.jpg',
  microbesForest: '/src/assets/images/world_microbes_forest_1796363139211.jpg',
  solarCity: '/src/assets/images/world_solar_city_1796363138610.jpg',
  evStreet: '/src/assets/images/world_ev_street_1796363140318.jpg',
} as const;

export interface RiyaTrait {
  title: string;
  description: string;
  accent: string;
}

export const RIYA_TRAITS: RiyaTrait[] = [
  {
    title: 'Curious',
    description:
      'Always digging deep into "Why?" and "How?" — turning complex scientific research into everyday eureka moments!',
    accent: 'text-emerald-700',
  },
  {
    title: 'Loves Nature',
    description:
      'From microscopic forest fungi to vast ocean currents, Riya treats every ecosystem as a living wonderland worth protecting.',
    accent: 'text-teal-700',
  },
  {
    title: 'Loves Science',
    description:
      'No doom-mongering — just empowering clean technology: solar photon physics, battery chemistry, and bio-recycling.',
    accent: 'text-sky-700',
  },
  {
    title: 'Learning is Fun',
    description:
      'Experience animated stories with Dr. Root, interactive 30-second quizzes, and fast-paced video shorts that stick in your mind.',
    accent: 'text-amber-700',
  },
  {
    title: 'Your Guide',
    description:
      'Whether you are a student, teacher, or climate enthusiast, Riya is always right beside you to explain every concept!',
    accent: 'text-emerald-800',
  },
];

export interface RealmEpisode {
  code: string;
  title: string;
  duration: string;
  summary: string;
  takeaway: string;
}

export interface BiomeWorld {
  id: WorldId;
  name: string;
  realmLabel: string;
  description: string;
  image: string;
  accentHex: string;
  accentBg: string;
  accentText: string;
  guideName: string;
  interactivePrompt: string;
  interactiveActionLabel: string;
  interactiveBoostedLabel: string;
  funFact: string;
  episodes: RealmEpisode[];
}

export const BIOME_WORLDS: BiomeWorld[] = [
  {
    id: 'microbes',
    name: 'Microbes Forest',
    realmLabel: 'Living Biome · Bio-Recycling',
    description:
      'Discover how microscopic cleanup crews recycle leftover food, generate clean biogas, purify industrial wastewater, neutralize toxic chemicals, and restore oil-polluted oceans!',
    image: ASSETS.microbesForest,
    accentHex: '#15803D',
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-800',
    guideName: 'Riya & Dr. Root',
    interactivePrompt: 'Sprinkle kitchen compost to wake up the glowing forest microbes!',
    interactiveActionLabel: 'Feed Forest Microbes',
    interactiveBoostedLabel: 'Microbes Recycling!',
    funFact:
      'A single teaspoon of healthy forest soil holds more helpful microbes than there are people on Planet Earth.',
    episodes: [
      {
        code: 'EP 0',
        title: 'Meet the Cleanup Crew',
        duration: '2 min',
        summary:
          'Riya and Dr. Root shrink down to meet the microscopic heroes quietly cleaning soil, rivers, and forests every day.',
        takeaway: 'Microbes are nature’s invisible recycling superheroes.',
      },
      {
        code: 'EP 1',
        title: 'How Do Microbes Help Manage Food Waste',
        duration: '2 min',
        summary:
          'Watch hungry anaerobic bacteria inside a biodigester transform leftover veggie peels into clean cooking biogas and rich compost.',
        takeaway: 'Food scraps hold clean energy when microbes recycle them!',
      },
      {
        code: 'EP 2',
        title: 'How Do Microbes Help Manage Human and Animal Waste',
        duration: '2 min',
        summary:
          'Learn how natural microbial teams safely break down organic waste into clean fertilizer and renewable methane fuel.',
        takeaway: 'Smart bio-digesters turn waste into clean farm power.',
      },
      {
        code: 'EP 3',
        title: 'How Do Microbes Help Clean Industrial Wastewater?',
        duration: '3 min',
        summary:
          'Explore living water-treatment pools where helpful bacteria filter impurities so rivers stay sparkling clean.',
        takeaway: 'Living bioreactors help return clean water to nature.',
      },
      {
        code: 'EP 4',
        title: 'How Do Microbes Help Clean Toxins',
        duration: '2 min',
        summary:
          'Dr. Root demonstrates bioremediation—how specialized microbes neutralize stubborn pollutants in soil.',
        takeaway: 'Nature has evolved enzymes that break harmful chemicals apart.',
      },
      {
        code: 'EP 5',
        title: 'How Do Microbes Help Clean Up Oil Spills',
        duration: '3 min',
        summary:
          'Meet marine oil-eating microbes that break sticky ocean spills into harmless water and natural compounds.',
        takeaway: 'Microscopic ocean helpers protect seabirds and coral reefs.',
      },
    ],
  },
  {
    id: 'solar',
    name: 'Solar City',
    realmLabel: 'Power Biome · Solar & Agrivoltaics',
    description:
      'Explore the sun-powered metropolis! Discover record-breaking solar installations, why farming crops under solar panels (Agrivoltaics) saves water, and the 30,000 TWh power surge.',
    image: ASSETS.solarCity,
    accentHex: '#D97706',
    accentBg: 'bg-amber-600',
    accentText: 'text-amber-800',
    guideName: 'Riya',
    interactivePrompt: 'Boost the golden sunshine to light up Solar City’s clean energy grid!',
    interactiveActionLabel: 'Boost Sunshine',
    interactiveBoostedLabel: 'Solar Grid Glowing!',
    funFact:
      'Enough sunlight reaches Earth in just one hour to power the entire planet’s electricity needs for a whole year.',
    episodes: [
      {
        code: 'EP 0',
        title: 'Welcome to the World of Solar Power',
        duration: '2 min',
        summary:
          'Soar over Solar City with Riya to see how bright daytime rays quietly power homes, classrooms, and parks.',
        takeaway: 'Sunlight is Earth’s biggest, cleanest energy source.',
      },
      {
        code: 'EP 1',
        title: 'How Fast is Solar Power Growing?',
        duration: '2 min',
        summary:
          'Uncover the record-breaking clean energy surge bringing solar panels to millions of roofs and farms worldwide.',
        takeaway: 'Solar is the fastest-growing source of electricity in history.',
      },
      {
        code: 'EP 2',
        title: "Solar Panels 101: What's Inside a Solar Panel?",
        duration: '3 min',
        summary:
          'Follow a speeding photon from the Sun as it taps a silicon solar cell and nudges electrons into clean electricity.',
        takeaway: 'Photons + silicon cells = silent, smoke-free electricity.',
      },
      {
        code: 'EP 3',
        title: 'Rooftop Solar vs Solar Farms: What’s the Difference?',
        duration: '3 min',
        summary:
          'Compare neighborhood rooftop panels with giant solar farms—plus see how agrivoltaics grows crops right underneath!',
        takeaway: 'Shading crops under panels saves water and cools the panels too.',
      },
    ],
  },
  {
    id: 'ev',
    name: 'EV Street',
    realmLabel: 'Mobility Biome · Clean Mobility',
    description:
      'Take the fast lane into zero-emission transportation! Unpack the truth about fossil fuel engine waste, how the Battery Management System (BMS) thinks, and heavy fleet solutions.',
    image: ASSETS.evStreet,
    accentHex: '#0284C7',
    accentBg: 'bg-sky-600',
    accentText: 'text-sky-800',
    guideName: 'Riya & Living Earth',
    interactivePrompt: 'Tap to send a clean solar charge to the cruising electric cars!',
    interactiveActionLabel: 'Charge EV Street',
    interactiveBoostedLabel: '100% Clean Charge!',
    funFact:
      'Electric cars capture energy back into their batteries every time they slow down—it is called regenerative braking!',
    episodes: [
      {
        code: 'EP 0',
        title: 'All About EVs | Everything You Need to Know About Electric Cars',
        duration: '2 min',
        summary:
          'Take a whisper-quiet cruise down EV Street and see why electric motors need zero petrol and release zero tailpipe smoke.',
        takeaway: 'Electric vehicles keep neighborhood air crisp and quiet.',
      },
      {
        code: 'EP 1',
        title: 'Electric Cars vs Normal Cars: How Are They Different?',
        duration: '3 min',
        summary:
          'Peek under both hoods! See how combustion engines waste most energy as heat while EVs turn almost all power into motion.',
        takeaway: 'EVs use energy 3–4× more efficiently than petrol engines.',
      },
      {
        code: 'EP 2',
        title: 'EV Batteries: Lithium, Charging & Cost Explained',
        duration: '3 min',
        summary:
          'Shrink down to watch lithium ions surf cleanly inside a battery pack guided by the smart Battery Management System (BMS).',
        takeaway: 'Smart BMS software keeps EV batteries safe, cool, and long-lasting.',
      },
      {
        code: 'EP 3',
        title: 'What Are the Different Types of Electric Vehicles?',
        duration: '2 min',
        summary:
          'From electric bicycles and school buses to delivery vans and family cars, meet the whole clean mobility family!',
        takeaway: 'Clean electric wheels come in every size—from scooters to buses.',
      },
      {
        code: 'EP 4',
        title: '3 Surprising Facts About Electric Vehicles',
        duration: '2 min',
        summary:
          'Discover regenerative braking, instant smooth acceleration, and how solar canopies turn parked cars into sunshine riders.',
        takeaway: 'Slowing down in an EV actually helps refill its battery!',
      },
    ],
  },
];

export interface ClimateShort {
  id: string;
  worldId: WorldId;
  worldName: string;
  title: string;
  duration: string;
  characters: string;
  thumbnail: string;
  hook: string;
  beats: {
    caption: string;
    fact: string;
  }[];
}

export const SHORTS_UNIVERSE: ClimateShort[] = [
  {
    id: 'short-tom-riya-energy',
    worldId: 'solar',
    worldName: 'Solar City',
    title: 'Meet Tom & Riya | Making Energy Simple',
    duration: '45 sec',
    characters: 'Tom & Riya',
    thumbnail: ASSETS.solarCity,
    hook: 'Ever wondered how sunlight turns into the spark that lights up your bedroom lamp?',
    beats: [
      {
        caption: 'Tom asks Riya where clean electricity actually starts.',
        fact: 'Sunlight carries tiny energy packets called photons every second.',
      },
      {
        caption: 'Riya shows how rooftop solar panels catch sunbeams with zero noise or smoke!',
        fact: 'Clean solar energy powers homes while keeping the sky sparkling blue.',
      },
    ],
  },
  {
    id: 'short-batteries',
    worldId: 'ev',
    worldName: 'EV Street',
    title: 'Batteries Are So So Useful',
    duration: '50 sec',
    characters: 'Riya',
    thumbnail: ASSETS.evStreet,
    hook: 'From toy robots to neighborhood electric buses, rechargeable batteries store clean sunshine!',
    beats: [
      {
        caption: 'Inside every EV battery, millions of tiny lithium ions wait to surf into action.',
        fact: 'Batteries store solar and wind energy so clean power works even at night.',
      },
      {
        caption: 'And when EVs slow down, regenerative braking refills the battery automatically!',
        fact: 'Smart battery recycling gives clean metals a second life.',
      },
    ],
  },
  {
    id: 'short-recycling-bicycling',
    worldId: 'ev',
    worldName: 'EV Street',
    title: 'Recycling or Bicycling? | Tom & Riya',
    duration: '48 sec',
    characters: 'Tom & Riya',
    thumbnail: ASSETS.evStreet,
    hook: 'Two everyday superpowers—pedaling to school and sorting recyclables—team up for Planet Earth!',
    beats: [
      {
        caption: 'Tom votes for bicycling because pedals run on breakfast power and zero fumes!',
        fact: 'Short bike rides keep neighborhoods healthy, quiet, and carbon-free.',
      },
      {
        caption: 'Riya cheers for both—recycling saves energy while cycling saves fuel!',
        fact: 'Small daily habits add up fast when millions of kids join in.',
      },
    ],
  },
  {
    id: 'short-earthworms',
    worldId: 'microbes',
    worldName: 'Microbes Forest',
    title: "Don't Hurt Earthworms — Here's Why...",
    duration: '55 sec',
    characters: 'Riya & Dr. Root',
    thumbnail: ASSETS.microbesForest,
    hook: 'Those wiggly garden visitors are actually tiny underground farmers helping every tree grow!',
    beats: [
      {
        caption: 'Earthworms dig cozy tunnels that let rainwater and fresh air reach plant roots.',
        fact: 'Worms team up with soil microbes to create super-rich compost.',
      },
      {
        caption: 'Next time you spot an earthworm on a rainy sidewalk, gently let it wiggle back to the soil!',
        fact: 'Healthy living soil stores carbon and grows stronger forests.',
      },
    ],
  },
  {
    id: 'short-banana-peel',
    worldId: 'microbes',
    worldName: 'Microbes Forest',
    title: 'What Can a Banana Peel Do? | Riya & Roger',
    duration: '42 sec',
    characters: 'Riya & Roger',
    thumbnail: ASSETS.microbesForest,
    hook: 'Don’t toss that banana peel into the trash—see the magical second life microbes give it!',
    beats: [
      {
        caption: 'Roger thinks a banana peel is just slippery garbage—until Riya zooms in!',
        fact: 'Composted fruit peels feed helpful microbes and nourish garden soil.',
      },
      {
        caption: 'In a biodigester, fruit scraps can even help make clean biogas energy!',
        fact: 'Nothing in nature is truly waste when bio-recycling gets to work.',
      },
    ],
  },
  {
    id: 'short-amazing-microbes',
    worldId: 'microbes',
    worldName: 'Microbes Forest',
    title: 'Welcome to the Amazing World of Microbes!',
    duration: '52 sec',
    characters: 'Dr. Root & Riya',
    thumbnail: ASSETS.microbesForest,
    hook: 'Too tiny to see without a microscope, yet mighty enough to heal whole oceans!',
    beats: [
      {
        caption: 'Dr. Root opens his glowing jar to show friendly microbes hard at work.',
        fact: 'Helpful microbes purify wastewater, enrich roots, and clean oil spills.',
      },
      {
        caption: 'Without microscopic helpers, forests and oceans couldn’t recycle nutrients!',
        fact: 'Microbes are Earth’s oldest and busiest climate protectors.',
      },
    ],
  },
  {
    id: 'short-whales',
    worldId: 'solar',
    worldName: 'Living Oceans',
    title: 'Whales Are Lovable! | Fun Ocean Adventure',
    duration: '58 sec',
    characters: 'Riya & Living Earth',
    thumbnail: ASSETS.heroMeadow,
    hook: 'Did you know gentle ocean giants like whales are also giant helpers in fighting climate change?',
    beats: [
      {
        caption: 'When whales dive deep and surface, they stir up nutrients that help tiny ocean phytoplankton bloom.',
        fact: 'Ocean phytoplankton absorb huge amounts of CO₂ and produce fresh oxygen!',
      },
      {
        caption: 'Protecting joyful whales protects the breathing heart of our blue planet.',
        fact: 'A single great whale supports thousands of tiny ocean helpers.',
      },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  world: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    world: 'Solar City',
    question: 'What gives solar panels their power?',
    options: ['Ice cream', 'Snowballs', 'Sunlight', 'Sand'],
    correctIndex: 2,
    explanation:
      'Yay! Solar panels catch bright sunlight to turn on lights and fans in our homes and schools.',
  },
  {
    id: 'q2',
    world: 'EV Street',
    question: 'Why are electric cars good for our air?',
    options: [
      'They blow giant soap bubbles',
      'They make no dirty smoke',
      'They run on orange juice',
      'They fly into the clouds',
    ],
    correctIndex: 1,
    explanation:
      'That’s right! Electric cars use batteries instead of petrol, so the air stays clean and fresh.',
  },
  {
    id: 'q3',
    world: 'Microbes Forest',
    question: 'What can tiny nature helpers turn a banana peel into?',
    options: [
      'A shiny toy truck',
      'A pair of socks',
      'A wooden chair',
      'Healthy soil for plants',
    ],
    correctIndex: 3,
    explanation:
      'Awesome! Friendly tiny microbes turn fruit peels into rich soil that helps flowers and trees grow.',
  },
  {
    id: 'q4',
    world: 'Garden Friends',
    question: 'Why are wiggly earthworms great friends for gardens?',
    options: [
      'They help plants grow strong',
      'They paint the grass blue',
      'They hide our shoes',
      'They chase the sun away',
    ],
    correctIndex: 0,
    explanation:
      'You got it! Earthworms dig little tunnels so water and air reach plant roots easily.',
  },
];

export const EARTH_MESSAGES = [
  'Hey, Little Explorer!',
  "Let's save our planet!",
  'Ready to discover something amazing?',
  'Our planet is full of surprises!',
];

export const RIYA_MESSAGES = [
  "Hi! I'm Riya—let's dig into \"Why?\" and \"How?\" together!",
  'No boring lectures—just wild discoveries and super microbes!',
  'Click Living Earth beside me to say hello!',
  'Ready to explore Microbes Forest, Solar City, and EV Street?',
];

export const DR_ROOT_MESSAGES = [
  'Ho-ho! My glowing jar is full of helpful soil microbes!',
  'Microbes recycle food waste, clean water, and even heal oil spills!',
  'Healthy roots and wiggly earthworms keep our forests humming!',
  'Never underestimate a microscopic superhero!',
];
