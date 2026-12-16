export type GalleryItem = {
  id: number;
  category: "Academy" | "Founder" | "Classrooms" | "Training Sessions" | "Workshops" | "Events";
  title: string;
  caption: string;
  // Replace with a verified academy photograph, e.g. "/gallery/classroom-01.jpg".
  image?: string;
  tone: "emerald" | "sage" | "deep" | "moss";
};

export const galleryCategories = [
  "All",
  "Academy",
  "Founder",
  "Classrooms",
  "Training Sessions",
  "Workshops",
  "Events",
] as const;

export const galleryItems: GalleryItem[] = [
  { id: 1, category: "Academy", title: "Academy Exterior", caption: "Placeholder — replace with a verified academy photograph.", tone: "emerald" },
  { id: 2, category: "Founder", title: "Founder Portrait", caption: "Placeholder — replace with a verified portrait of CA Dheeraj Rawlani.", tone: "deep" },
  { id: 3, category: "Classrooms", title: "Learning Space", caption: "Placeholder — replace with a verified classroom photograph.", tone: "moss" },
  { id: 4, category: "Training Sessions", title: "Market Education Session", caption: "Placeholder — replace with a verified training photograph.", tone: "sage" },
  { id: 5, category: "Workshops", title: "Learning Workshop", caption: "Placeholder — replace with a verified workshop photograph.", tone: "emerald" },
  { id: 6, category: "Classrooms", title: "Classroom Environment", caption: "Placeholder — replace with a verified classroom photograph.", tone: "deep" },
  { id: 7, category: "Events", title: "Academy Event", caption: "Placeholder — replace with a verified event photograph.", tone: "moss" },
  { id: 8, category: "Training Sessions", title: "Guided Learning", caption: "Placeholder — replace with a verified training photograph.", tone: "sage" },
  { id: 9, category: "Academy", title: "Nagpur Campus", caption: "Placeholder — replace with a verified campus photograph.", tone: "deep" },
  { id: 10, category: "Workshops", title: "Practical Workshop", caption: "Placeholder — replace with a verified workshop photograph.", tone: "emerald" },
  { id: 11, category: "Events", title: "Knowledge Session", caption: "Placeholder — replace with a verified event photograph.", tone: "sage" },
  { id: 12, category: "Founder", title: "Mentorship Moment", caption: "Placeholder — replace with a verified founder photograph.", tone: "moss" },
];