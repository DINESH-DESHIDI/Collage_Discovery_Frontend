export const courseCategories = [
  { slug: "engineering", name: "Engineering", icon: "Cpu", count: 2840 },
  { slug: "management", name: "Management", icon: "Briefcase", count: 1620 },
  { slug: "medical", name: "Medical", icon: "Stethoscope", count: 980 },
  { slug: "law", name: "Law", icon: "Scale", count: 540 },
  { slug: "design", name: "Design", icon: "Palette", count: 410 },
  { slug: "arts", name: "Arts & Humanities", icon: "BookOpen", count: 1230 },
  { slug: "science", name: "Science", icon: "FlaskConical", count: 1750 },
  { slug: "commerce", name: "Commerce", icon: "TrendingUp", count: 1340 },
];

const recruiters = ["Google", "Microsoft", "Amazon", "Goldman Sachs", "McKinsey", "TCS", "Infosys", "Deloitte", "Adobe", "JPMorgan"];

const sampleReviews = (seed) => [
  {
    id: `r-${seed}-1`,
    author: "Aarav Sharma",
    rating: 4.5,
    date: "2025-02-14",
    title: "Outstanding academics and campus life",
    body: "Faculty is world-class, placements are strong, and the peer group pushes you to do your best work. Hostels could use an upgrade though.",
  },
  {
    id: `r-${seed}-2`,
    author: "Priya Menon",
    rating: 4.0,
    date: "2024-11-02",
    title: "Great exposure, intense workload",
    body: "Plenty of clubs and research opportunities. Be ready to grind — coursework is rigorous but rewarding.",
  },
  {
    id: `r-${seed}-3`,
    author: "Rahul Verma",
    rating: 4.8,
    date: "2025-04-21",
    title: "Best decision of my life",
    body: "Network you build here is unmatched. Alumni actively help juniors and the recruitment cell is top-notch.",
  },
];

const baseCourses = [
  { name: "B.Tech Computer Science", category: "Engineering", duration: "4 years", fees: 240000, seats: 120 },
  { name: "B.Tech Electronics", category: "Engineering", duration: "4 years", fees: 220000, seats: 90 },
  { name: "MBA", category: "Management", duration: "2 years", fees: 1800000, seats: 240 },
  { name: "BBA", category: "Management", duration: "3 years", fees: 320000, seats: 60 },
  { name: "B.Sc Physics", category: "Science", duration: "3 years", fees: 80000, seats: 60 },
];

const make = (
  id,
  name,
  shortName,
  city,
  state,
  type,
  rating,
  feesMin,
  feesMax,
  ranking,
  est,
  image,
) => ({
  id,
  name,
  shortName,
  city,
  state,
  location: `${city}, ${state}`,
  image,
  logo: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(shortName)}&backgroundType=gradientLinear`,
  rating,
  reviewsCount: 200 + Math.floor(rating * 100),
  feesMin,
  feesMax,
  established: est,
  type,
  ranking,
  accreditation: ["NAAC A++", "NBA", "UGC"],
  courses: baseCourses,
  placement: {
    averagePackage: 1200000 + ranking * 50000,
    highestPackage: 8000000 - ranking * 100000,
    placementRate: Math.min(98, 70 + Math.round(rating * 5)),
    topRecruiters: recruiters.slice(0, 6),
  },
  description: `${name} is a premier ${type.toLowerCase()} institution established in ${est}, renowned for academic excellence, cutting-edge research, and a vibrant student community. The campus blends modern infrastructure with a rich legacy of producing leaders across industries.`,
  facilities: ["Smart Classrooms", "Central Library", "Sports Complex", "Hostels", "Innovation Lab", "Cafeteria", "Medical Center", "Wi-Fi Campus"],
  reviews: sampleReviews(ranking),
});

export const colleges = [
  make("iit-bombay", "Indian Institute of Technology Bombay", "IITB", "Mumbai", "Maharashtra", "Government", 4.8, 220000, 280000, 1, 1958, "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80"),
  make("iit-delhi", "Indian Institute of Technology Delhi", "IITD", "New Delhi", "Delhi", "Government", 4.7, 220000, 280000, 2, 1961, "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1200&q=80"),
  make("iim-ahmedabad", "Indian Institute of Management Ahmedabad", "IIMA", "Ahmedabad", "Gujarat", "Government", 4.9, 2400000, 2500000, 3, 1961, "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80"),
  make("bits-pilani", "Birla Institute of Technology and Science", "BITS", "Pilani", "Rajasthan", "Private", 4.6, 450000, 520000, 4, 1964, "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&q=80"),
  make("nit-trichy", "National Institute of Technology Trichy", "NITT", "Tiruchirappalli", "Tamil Nadu", "Government", 4.5, 180000, 200000, 5, 1964, "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=1200&q=80"),
  make("vit-vellore", "Vellore Institute of Technology", "VIT", "Vellore", "Tamil Nadu", "Private", 4.3, 360000, 440000, 6, 1984, "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80"),
  make("du-delhi", "University of Delhi", "DU", "New Delhi", "Delhi", "Government", 4.4, 30000, 90000, 7, 1922, "https://images.unsplash.com/photo-1568792923760-d70635a89fdc?w=1200&q=80"),
  make("manipal", "Manipal Academy of Higher Education", "MAHE", "Manipal", "Karnataka", "Deemed", 4.4, 480000, 600000, 8, 1953, "https://images.unsplash.com/photo-1599687351724-dfa3c4ff81b1?w=1200&q=80"),
  make("srm-chennai", "SRM Institute of Science and Technology", "SRM", "Chennai", "Tamil Nadu", "Private", 4.1, 280000, 400000, 9, 1985, "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1200&q=80"),
  make("aiims-delhi", "All India Institute of Medical Sciences", "AIIMS", "New Delhi", "Delhi", "Government", 4.9, 6000, 12000, 10, 1956, "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80"),
  make("nls-bangalore", "National Law School of India University", "NLSIU", "Bangalore", "Karnataka", "Government", 4.7, 280000, 320000, 11, 1987, "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80"),
  make("nid-ahmedabad", "National Institute of Design", "NID", "Ahmedabad", "Gujarat", "Government", 4.6, 320000, 380000, 12, 1961, "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80"),
];

export const getCollegeById = (id) => colleges.find((c) => c.id === id);
