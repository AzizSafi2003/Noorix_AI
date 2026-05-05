export const courses = [
  {
    id: 1,
    slug: "english-advanced",
    tag: "Language",
    image: "/images/english_advanced.png",
    title: "English 1-year Program",
    description:
      "A one-year intensive English program that builds full fluency in speaking, listening, reading, and writing for academic or professional success.",
    linkText: "Start English Journey",
    fullDescription:
      "Comprehensive exam preparation with practice tests, speaking drills, and writing feedback. Achieve your target band score with expert guidance from certified instructors.",
    duration: "12-months",
    level: "All Levels",
    price: "$199",
    lessons: "4-lessons / week",
    students: 5680,
    timeline: "2-hours / day",
  },
  {
    id: 2,
    slug: "english-prep",
    tag: "Language",
    image: "/images/english_prep.png",
    title: "English 6-months Program",
    description:
      "A six-month intensive English program that rapidly develops fluency in speaking, listening, reading, and writing for academic or career goals.",
    linkText: "Start English Journey",
    fullDescription:
      "Comprehensive exam preparation with practice tests, speaking drills, and writing feedback. Achieve your target band score with expert guidance from certified instructors.",
    duration: "6 months",
    level: "All Levels",
    price: "$199",
    lessons: "4-lessons / week",
    students: 5680,
    timeline: "2-hours / day",
  },
  {
    id: 3,
    slug: "german-language",
    tag: "Language",
    image: "/images/germany.png",
    title: "German Language",
    description:
      "Build strong speaking, reading, and listening skills to communicate confidently in real-life German situations and daily conversations.",
    linkText: "Start Learning",
    fullDescription:
      "From A1 to B2 level, master German grammar, vocabulary, and pronunciation. Interactive lessons with native speakers and real-world conversation practice.",
    duration: "6 months",
    level: "Beginner to Intermediate",
    price: "$249",
    lessons: "4-lessons / week",
    students: 1890,
    timeline: "2-hours / day",
  },
  {
    id: 4,
    slug: "forex-trading",
    tag: "Trading",
    image: "/images/forex.png",
    title: "Forex Trading",
    description:
      "Learn how Forex trading works, analyze global currency markets, and develop strategies to trade confidently while managing risk effectively.",
    linkText: "Begin Trading Journey",
    fullDescription:
      "Master the world's largest financial market. From technical analysis to risk management, this course equips you with the skills to trade forex profitably and consistently.",
    duration: "6 months",
    level: "Intermediate",
    price: "$399",
    lessons: "4-lessons / week",
    students: 2150,
    timeline: "1-hour / day",
    teacher: "Dr, Hamdidullah Afghan & Olfatullah Ibrahimi",
  },
  {
    id: 5,
    slug: "ai-tools",
    tag: "AI",
    image: "/images/ai.png",
    title: "AI Tools",
    description:
      "Learn how to use modern AI tools to create content, automate tasks, and work more efficiently in daily digital workflows.",
    linkText: "Explore Tools",
    fullDescription:
      "Discover ChatGPT, Midjourney, and other cutting-edge AI tools. Learn prompt engineering and automation to 10x your productivity in any profession.",
    duration: "6 months",
    level: "Beginner",
    price: "$149",
    lessons: "4-lessons / week",
    students: 8930,
    timeline: "2-hours / day",
  },
] as const;

export type Course = (typeof courses)[number];
