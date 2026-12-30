export const talents = [
  {
    slug: "arif-rahman",
    name: "Arif Rahman",
    role: "Film Director",
    category: "Film & Video",
    location: "Dhaka",
    rating: 4.9,
    reviews: 38,
    experience: 12,
    availability: "Available",
    skills: ["TVC", "Storytelling", "Creative Direction"],
    clients: ["bKash", "Grameenphone", "Coca-Cola"],
    bio: "Award-winning director creating human stories for ambitious brands across South Asia.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=85",
    featured: true,
    dayRate: "$620",
  },
  {
    slug: "nabila-sultana",
    name: "Nabila Sultana",
    role: "Brand Designer",
    category: "Design",
    location: "Dhaka",
    rating: 4.8,
    reviews: 27,
    experience: 8,
    availability: "Available",
    skills: ["Brand Identity", "Art Direction", "Packaging"],
    clients: ["Pathao", "Aarong", "Unilever"],
    bio: "Independent brand designer turning complex ideas into memorable visual systems.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&q=85",
    featured: true,
    dayRate: "$410",
  },
  {
    slug: "tanvir-hossain",
    name: "Tanvir Hossain",
    role: "Cinematographer",
    category: "Film & Video",
    location: "Chattogram",
    rating: 4.7,
    reviews: 21,
    experience: 10,
    availability: "Busy",
    skills: ["Cinematography", "Lighting", "Color"],
    clients: ["Robi", "Samsung", "BRAC"],
    bio: "Cinematographer focused on cinematic commercials, documentaries, and branded films.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=85",
    featured: false,
    dayRate: "$540",
  },
  {
    slug: "sadia-afrin",
    name: "Sadia Afrin",
    role: "Copywriter",
    category: "Writing",
    location: "Dhaka",
    rating: 5,
    reviews: 19,
    experience: 6,
    availability: "Available",
    skills: ["Copywriting", "Campaigns", "Brand Voice"],
    clients: ["Daraz", "Banglalink", "Foodpanda"],
    bio: "Bilingual copywriter building distinct brand voices in Bangla and English.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=85",
    featured: true,
    dayRate: "$290",
  },
  {
    slug: "fahim-ahmed",
    name: "Fahim Ahmed",
    role: "3D Animator",
    category: "Animation",
    location: "Sylhet",
    rating: 4.6,
    reviews: 15,
    experience: 5,
    availability: "Available",
    skills: ["3D Animation", "Blender", "Motion Design"],
    clients: ["Walton", "Nagad", "Pran"],
    bio: "3D artist and motion designer making products move with character and clarity.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1600&q=85",
    featured: false,
    dayRate: "$360",
  },
  {
    slug: "mehjabin-karim",
    name: "Mehjabin Karim",
    role: "UX/UI Designer",
    category: "Design",
    location: "Remote",
    rating: 4.9,
    reviews: 42,
    experience: 9,
    availability: "Unavailable",
    skills: ["Product Design", "Figma", "Design Systems"],
    clients: ["ShopUp", "Telenor", "Bkash"],
    bio: "Product designer crafting inclusive digital experiences used by millions.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=85",
    featured: true,
    dayRate: "$480",
  },
  {
    slug: "zahin-chowdhury",
    name: "Zahin Chowdhury",
    role: "Photographer",
    category: "Photography",
    location: "Dhaka",
    rating: 4.5,
    reviews: 13,
    experience: 4,
    availability: "Available",
    skills: ["Fashion", "Portrait", "Retouching"],
    clients: ["Yellow", "Ecstasy", "The Daily Star"],
    bio: "Fashion and portrait photographer with an editorial eye and a love for natural light.",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=1600&q=85",
    featured: false,
    dayRate: "$320",
  },
  {
    slug: "raisa-noor",
    name: "Raisa Noor",
    role: "Creative Strategist",
    category: "Strategy",
    location: "Remote",
    rating: 4.8,
    reviews: 24,
    experience: 7,
    availability: "Busy",
    skills: ["Brand Strategy", "Research", "Campaign Planning"],
    clients: ["BAT", "Marico", "Nestlé"],
    bio: "Creative strategist connecting cultural insight with commercially effective ideas.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85",
    cover:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85",
    featured: false,
    dayRate: "$440",
  },
];

export const categories = [
  ...new Set(talents.map((talent) => talent.category)),
];
export const locations = [...new Set(talents.map((talent) => talent.location))];
export const skills = [
  ...new Set(talents.flatMap((talent) => talent.skills)),
].sort();

export function getTalent(slug) {
  return talents.find((talent) => talent.slug === slug);
}
