export const CATEGORIES = [
  'All',
  'Workshops',
  'Seminars',
  'Sports',
  'Societies',
  'Academic Events',
];

export const COVER_IMAGE_PRESETS = [
  {
    id: 'img-tech',
    label: 'Tech Workshop',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'img-ai',
    label: 'AI Seminar',
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'img-sports',
    label: 'Sports Arena',
    url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'img-festival',
    label: 'Campus Festival',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'img-academic',
    label: 'Academic Hall',
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'img-coding',
    label: 'Hackathon',
    url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
  },
];

export const INITIAL_USERS = [
  {
    id: 'user-student-1',
    name: 'AFFAN',
    email: 'affan@eventhub.com',
    password: 'Affan123',
    role: 'student',
    department: 'Computer Science',
    semester: '6th Semester',
    studentId: 'CS-2023-042',
    avatar:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'user-admin-1',
    name: 'admin',
    email: 'admin@eventhub.com',
    password: 'Admin123',
    role: 'admin',
    department: 'Student Affairs & Events',
    title: 'Lead Event Coordinator',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
  },
];

export const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: 'Generative AI & LLM Engineering Summit',
    description:
      'Explore transformer architectures, prompt engineering, and production deployment of large language models with industry researchers and faculty.',
    category: 'Seminars',
    date: '2026-12-18',
    time: '10:00 AM - 01:00 PM',
    venue: 'Main Auditorium, Block A',
    organizerName: 'AI Research Society',
    availableSeats: 42,
    totalCapacity: 150,
    coverImage:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    status: 'upcoming',
  },
  {
    id: 'evt-2',
    title: 'Full-Stack React Native & Expo Bootcamp',
    description:
      'Hands-on mobile engineering workshop covering navigation, animations, local persistence, and shipping cross-platform apps.',
    category: 'Workshops',
    date: '2026-12-20',
    time: '02:00 PM - 05:30 PM',
    venue: 'Innovation Lab 302, CS Wing',
    organizerName: 'Google Developer Student Club',
    availableSeats: 18,
    totalCapacity: 60,
    coverImage:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    status: 'upcoming',
  },
  {
    id: 'evt-3',
    title: 'Inter-Departmental Athletics & Track Meet',
    description:
      'Annual university track and field championship featuring 100m sprints, relay races, long jump, and team trophies.',
    category: 'Sports',
    date: '2026-12-22',
    time: '08:30 AM - 04:00 PM',
    venue: 'University Olympic Stadium',
    organizerName: 'Directorate of Sports',
    availableSeats: 120,
    totalCapacity: 300,
    coverImage:
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-4',
    title: 'Winter Cultural & Arts Festival 2026',
    description:
      'Celebrate campus diversity with live acoustic performances, fine arts exhibitions, street food stalls, and drama showcases.',
    category: 'Societies',
    date: '2026-12-26',
    time: '04:00 PM - 09:30 PM',
    venue: 'Central Campus Quad',
    organizerName: 'Arts & Culture Society',
    availableSeats: 210,
    totalCapacity: 500,
    coverImage:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    status: 'upcoming',
  },
  {
    id: 'evt-5',
    title: 'CodeSprint 24-Hour Hackathon',
    description:
      'Form teams of up to four to build impactful software solutions for campus sustainability. Mentorship, meals, and cash prizes included.',
    category: 'Academic Events',
    date: '2026-12-28',
    time: '09:00 AM - 09:00 AM (+1d)',
    venue: 'Engineering Atrium',
    organizerName: 'ACM Student Chapter',
    availableSeats: 24,
    totalCapacity: 120,
    coverImage:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-6',
    title: 'Tech Career & Resume Clinic',
    description:
      'One-on-one portfolio reviews, mock technical interviews, and internship guidance from senior alumni working at top tech firms.',
    category: 'Seminars',
    date: '2027-01-05',
    time: '11:00 AM - 02:00 PM',
    venue: 'Career Center Seminar Hall',
    organizerName: 'Placement & Career Office',
    availableSeats: 35,
    totalCapacity: 80,
    coverImage:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-7',
    title: 'Startup Founders & Pitch Workshop',
    description:
      'Learn how to validate startup ideas, craft compelling investor pitch decks, and secure seed funding while still in university.',
    category: 'Workshops',
    date: '2027-01-08',
    time: '03:00 PM - 06:00 PM',
    venue: 'Business Incubation Center',
    organizerName: 'Entrepreneurship Club',
    availableSeats: 15,
    totalCapacity: 50,
    coverImage:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-8',
    title: 'Annual Research Symposium & Poster Expo',
    description:
      'Undergraduate and graduate researchers present peer-reviewed papers and prototypes across robotics, biotech, and clean energy.',
    category: 'Academic Events',
    date: '2027-01-12',
    time: '10:00 AM - 04:30 PM',
    venue: 'Science & Research Complex',
    organizerName: 'Office of Research',
    availableSeats: 85,
    totalCapacity: 200,
    coverImage:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-9',
    title: 'Varsity Basketball Knockout Finals',
    description:
      'Cheer on the university varsity teams in the thrilling championship finals under the floodlights.',
    category: 'Sports',
    date: '2027-01-15',
    time: '06:00 PM - 08:30 PM',
    venue: 'Indoor Sports Complex',
    organizerName: 'Athletics Union',
    availableSeats: 64,
    totalCapacity: 250,
    coverImage:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-10',
    title: 'UI/UX Design Systems Masterclass',
    description:
      'Deep dive into typography, spacing scales, accessible color contrast, and prototyping mobile interfaces in Figma.',
    category: 'Workshops',
    date: '2027-01-19',
    time: '01:30 PM - 04:30 PM',
    venue: 'Design Studio 104',
    organizerName: 'Design & Media Guild',
    availableSeats: 12,
    totalCapacity: 40,
    coverImage:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'upcoming',
  },
  {
    id: 'evt-11',
    title: 'Parliamentary Debate & Public Speaking Open',
    description:
      'Sharpen your rhetoric and critical thinking in our flagship inter-society parliamentary debate tournament.',
    category: 'Societies',
    date: '2026-11-18',
    time: '02:00 PM - 06:00 PM',
    venue: 'Humanities Lecture Theatre',
    organizerName: 'Literary & Debate Society',
    availableSeats: 0,
    totalCapacity: 100,
    coverImage:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'past',
  },
  {
    id: 'evt-12',
    title: 'Cybersecurity & Ethical Hacking Seminar',
    description:
      'Hands-on walkthrough of OWASP Top 10 vulnerabilities, network defense, and capture-the-flag strategies.',
    category: 'Seminars',
    date: '2026-11-10',
    time: '11:00 AM - 01:30 PM',
    venue: 'Auditorium B, Tech Center',
    organizerName: 'InfoSec Student Club',
    availableSeats: 0,
    totalCapacity: 120,
    coverImage:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
    featured: false,
    status: 'past',
  },
];

export const INITIAL_SAVED_IDS = ['evt-1', 'evt-4', 'evt-7'];
export const INITIAL_REGISTERED_IDS = ['evt-2', 'evt-3', 'evt-5'];
