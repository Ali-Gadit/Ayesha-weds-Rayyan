export interface DressSwatch {
  name: string;
  hex: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  day: string;
  gatheringTime: string;
  dinnerTime: string;
  venue: string;
  city: string;
  dressCode: string;
  swatches: DressSwatch[];
  mapsUrl: string;
  isoStart: string;
  isoEnd: string;
}

export interface StoryMilestone {
  phase: string;
  title: string;
  description: string;
}

export interface FamilyBlessing {
  id: string;
  author: string;
  relation: string;
  message: string;
}

export const WEDDING_DATA = {
  couple: {
    bride: "Ayesha",
    brideParents: "D/O Mr. & Mrs. Muhammad Bilal Gadit",
    groom: "Rayyan",
    groomParents: "S/O Mr. & Mrs. Abdul Razzaq Sorathia",
    monogram: "A & R",
    hashtag: "#AyeshaWedsRayyan",
  },
  dateSummary: "Friday, December 25, 2026",
  targetIsoDate: "2026-12-25T21:00:00",
  bismillahArabic: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
  welcomeEyebrow:
    "Together with our families, we joyfully invite you to celebrate the wedding of",
  blessingQuote:
    "And among His signs is that He created for you spouses from among yourselves, that you may find tranquility in them; and He placed between you affection and mercy.",
  blessingSource: "Surah Ar-Rum • 30:21",
  familyNote:
    "With hearts full of gratitude and joy, we request the honor of your presence and prayers as our beloved daughter steps into a new chapter of love, grace, and lifelong togetherness.",
  welcomingHosts: [
    "Mr. & Mrs. Muhammad Bilal Gadit (Parents of the Bride)",
    "Mr. & Mrs. Abdul Razzaq Sorathia (Parents of the Groom)",
    "Warmly Awaited By: Siblings, Elders & All Near & Dear Ones",
  ],
  music: {
    label: "Ambient Melody",
  },
  scratchCard: {
    headline: "Save the Date",
    date: "December 25, 2026",
    day: "Friday Night",
    venue: "LA BELLE MARQUEE, Karachi",
    note: "Rukhsati • 9:00 PM Onwards",
  },
  storyMilestones: [
    {
      phase: "Chapter I",
      title: "Two Families, One Prayer",
      description:
        "What began with warm tea, nervous smiles, and heartfelt duas quickly felt like family destined to be united.",
    },
    {
      phase: "Chapter II",
      title: "The Ring & The Promise",
      description:
        "Surrounded by elders' blessings and joyful laughter, two hearts promised to walk together in kindness and faith.",
    },
    {
      phase: "Chapter III",
      title: "Our Forever Begins",
      description:
        "With lights, marigold, and cherished family all around, we celebrate the beginning of a lifetime together.",
    },
  ] satisfies StoryMilestone[],
  initialBlessings: [] as FamilyBlessing[],
  contact: {
    hostLabel: "Hosted with love by the Bride's Family",
    phoneDisplay: "0313-2791718",
    phoneTel: "03132791718",
    whatsappNumber: "923132791718",
  },
  events: [
    {
      id: "rukhsati",
      title: "Rukhsati",
      subtitle: "Sacred vows, warm blessings & royal wedding night",
      dateLabel: "Dec 25, 2026",
      day: "Friday Night",
      gatheringTime: "9:00 PM",
      dinnerTime: "10:30 PM",
      venue: "LA BELLE MARQUEE",
      city: "Karachi",
      dressCode: "Ivory, Rose Crimson & Antique Gold",
      swatches: [],
      mapsUrl: "https://www.google.com/maps/search/La+Belle+Marquee+Karachi",
      isoStart: "20261225T210000",
      isoEnd: "20261226T003000",
    },
  ] satisfies WeddingEvent[],
};
