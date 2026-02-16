// Mock data for development
// In production, this would come from a CMS or API

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  categorySlug: string;
  coverImage: string;
  author: {
    name: string;
    title: string;
    avatar: string;
    verified: boolean;
  };
  publishedAt: string;
  readingTime: number;
  views?: number;
  tags: string[];
}

export const mockArticles: NewsArticle[] = [
  {
    id: "1",
    slug: "silent-algorithmic-war",
    title: "The Silent Algorithmic War: Who Controls the Code?",
    excerpt:
      "Deep dive into the hidden protocols shaping global finance and the invisible hands guiding the digital age.",
    category: "Investigation",
    categorySlug: "investigation",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcizA43Eq-eVIo1iObRbaEBwUyfoNJwpGMXz2tF9_jDsWvZ3KNFMVwKP9hRmQLUwyQxCA8sqU2ocJKOv9nNFBMS6vjr71jR4J5uukB1vauNHEeGsB3IgXJQAy0mvi1S5hf4rjNRF5L-Faccd0omrePLVKl7l7CEJnR-DhBQompAr3V7px457C1yLGj0sSJLbPKt66xsKzmnb4CONDltAHJGPqM5AzHgdTqCaoYg2cgXu6wGNmTMeDkdpZP-1rCsPmR9pvbJ6pGbHF3",
    author: {
      name: "A. Verda",
      title: "Senior Investigative Journalist",
      avatar: "/avatars/verda.jpg",
      verified: true,
    },
    publishedAt: "2024-02-15T14:30:00Z",
    readingTime: 12,
    views: 24000,
    tags: ["AI", "Finance", "Technology"],
  },
  {
    id: "2",
    slug: "quantum-leaps-encryption",
    title: "Quantum Leaps in Data Encryption",
    excerpt:
      "New protocols promise unbreakable security, but at what cost to privacy?",
    category: "Tech",
    categorySlug: "tech",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC5CNVcwpv5b7N_hrxZ9myf0sc9hLh-AXjfTaTZO9JVT4HkbsBFjfTwYKPxwA8fTUr5-xH5ND6TD8o6y_fBaudNIGcznDyu2h-OndTnZzbqLVsekXYkwIvoGG-vqQBVWzVUaXY6qEYkKqgOGwz4wHKcGZ4egiMMg4m4wiVvFko2-yk-NTUaimPUz2rqb5iZuA1C7TDZ-Ev_F0IsQssThXIQWsLgDREQr0w_GUtN26pmXbsXtjZUAJh90Qsc3jgVw5VZBy_akXHsF5vQ",
    author: {
      name: "K. Chen",
      title: "Technology Analyst",
      avatar: "/avatars/chen.jpg",
      verified: true,
    },
    publishedAt: "2024-02-15T10:15:00Z",
    readingTime: 8,
    views: 18500,
    tags: ["Cybersecurity", "Quantum", "Encryption"],
  },
  {
    id: "3",
    slug: "neon-shortage-downtown",
    title: "Neon Shortage Hits Downtown Sector",
    excerpt:
      "The iconic glow of the city is flickering as supply chains falter.",
    category: "Urban",
    categorySlug: "urban",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhXQuXYtFSVc2kJ-ySwuFp6bJy0KgFSveFlntYpT3MKIw3koYsej-NhQj52z144qW09cS9fo0bz_Tja36Wi8EBHEdjdGNNRsdrNv0LcVVY0l5t8idAVGjoxe9ac2Fo2G4qa5h7QjLIGn5vBXble0I4M2A0S2MRpLRdKQtRarE3zs0j5aHRNfomIAUPj3IDIBDllEb68wLNUQxFzRDgHpxKGqUCKFLG2GyX6uoCNn0kajRADqdjSx9tow8KIwBa_ro2VucWksqffEDT",
    author: {
      name: "M. Santos",
      title: "Urban Affairs Reporter",
      avatar: "/avatars/santos.jpg",
      verified: false,
    },
    publishedAt: "2024-02-14T18:20:00Z",
    readingTime: 5,
    views: 12300,
    tags: ["Urban", "Economy", "Infrastructure"],
  },
  {
    id: "4",
    slug: "architect-web-4",
    title: "Interview: The Architect of Web 4.0",
    excerpt: '"The old internet is dead," claims the reclusive founder.',
    category: "Profile",
    categorySlug: "profile",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLxnzcFFA9R9F2Z-Ij1S2Gooqr65-iNBxtzvM_n16Ivtg23gWsdIzyCfQn1rVjAxMsYd17QY6IuTUTNd1zyrMU86cC_jL8fIRnRVgoPgS-4vR1ZsrAn1vd436YR8VgJgZZxQ5mBEkhKrOJsqswVkHHvdDXJDuSKoMfKLrgIUcUHjMtI9bCT5JRI8W_r2MgAp6IyL0TGji_mftHafNz0TsONB3pPAb4gQzIUk2zBM_t2hcLFiyHcmk8CYU3uyXIYqPemy1yKDqEHclU",
    author: {
      name: "R. Kim",
      title: "Staff Writer",
      avatar: "/avatars/kim.jpg",
      verified: true,
    },
    publishedAt: "2024-02-14T12:00:00Z",
    readingTime: 10,
    views: 32100,
    tags: ["Internet", "Technology", "Profile"],
  },
  {
    id: "5",
    slug: "crypto-markets-stabilize",
    title: "Crypto Markets Stabilize",
    excerpt:
      "After a week of volatility, the decentralized exchanges find equilibrium.",
    category: "Finance",
    categorySlug: "finance",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDklA2R0DJKQDg4LTpcb8R0XXY5hZ8iq64RFgSd0w8z0Ew_eAXDO-lo6x42MRiajNZH1s62U-55uHcLA77au4M1qoOi6YhdQnGajJhU4s4BaZ5wmw1nKlSTotJyMn0ZumR1DoTJLs4a9plVTUUa5fctJ-nqvMLL5n1OPbWIY31smLmDw9g-VFn2yG0tLVi2ctYlJC_-aqC-qIpP7lStXzY6wZ9pY-RdI720Gu8fWjKbFON72-vNCY7TltIDAS7bcJaKy6CzJPpDVUxW",
    author: {
      name: "L. Martinez",
      title: "Financial Correspondent",
      avatar: "/avatars/martinez.jpg",
      verified: true,
    },
    publishedAt: "2024-02-15T14:02:00Z",
    readingTime: 6,
    views: 15800,
    tags: ["Crypto", "Finance", "Markets"],
  },
];

export const trendingArticles: NewsArticle[] = [
  {
    id: "t1",
    slug: "net-neutrality-bill",
    title: "Senate Passes controversial 'Net-Neutrality 2.0' Bill",
    excerpt: "",
    category: "Politics",
    categorySlug: "politics",
    coverImage: "",
    author: {
      name: "",
      title: "",
      avatar: "",
      verified: false,
    },
    publishedAt: "2024-02-15T16:00:00Z",
    readingTime: 7,
    tags: ["Politics", "Technology"],
  },
  {
    id: "t2",
    slug: "mars-colony-return",
    title: "Mars Colony Project Announces First Return Flight",
    excerpt: "",
    category: "Science",
    categorySlug: "science",
    coverImage: "",
    author: {
      name: "",
      title: "",
      avatar: "",
      verified: false,
    },
    publishedAt: "2024-02-15T13:30:00Z",
    readingTime: 9,
    tags: ["Space", "Science"],
  },
  {
    id: "t3",
    slug: "zero-day-banking",
    title: "Zero-Day Exploit found in Major Banking Firmware",
    excerpt: "",
    category: "Cyber",
    categorySlug: "cyber",
    coverImage: "",
    author: {
      name: "",
      title: "",
      avatar: "",
      verified: false,
    },
    publishedAt: "2024-02-15T11:45:00Z",
    readingTime: 11,
    tags: ["Cybersecurity", "Banking"],
  },
  {
    id: "t4",
    slug: "analog-tech-comeback",
    title: "Why Analog Tech is Making a Massive Comeback",
    excerpt: "",
    category: "Culture",
    categorySlug: "culture",
    coverImage: "",
    author: {
      name: "",
      title: "",
      avatar: "",
      verified: false,
    },
    publishedAt: "2024-02-14T20:00:00Z",
    readingTime: 8,
    tags: ["Culture", "Technology", "Retro"],
  },
  {
    id: "t5",
    slug: "biohacking-implants",
    title: "Bio-hacking Implants: The Next Regulatory Nightmare?",
    excerpt: "",
    category: "Health",
    categorySlug: "health",
    coverImage: "",
    author: {
      name: "",
      title: "",
      avatar: "",
      verified: false,
    },
    publishedAt: "2024-02-14T15:30:00Z",
    readingTime: 10,
    tags: ["Health", "Technology", "Regulation"],
  },
];
