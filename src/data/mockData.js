/**
 * Mock data for the Smart Resume Search UI.
 * Replace with real API calls when connecting a backend.
 */

// ── Dashboard Stats ────────────────────────────────────────
export const dashboardStats = [
  {
    id: 1,
    label: 'Total Resumes',
    value: '2,847',
    change: '+12.5%',
    trend: 'up',
    icon: 'FileText',
    color: 'from-primary-500 to-primary-700',
  },
  {
    id: 2,
    label: 'AI Matches Today',
    value: '184',
    change: '+28.3%',
    trend: 'up',
    icon: 'Brain',
    color: 'from-accent-purple to-accent-indigo',
  },
  {
    id: 3,
    label: 'Top Skills Indexed',
    value: '1,293',
    change: '+5.1%',
    trend: 'up',
    icon: 'Sparkles',
    color: 'from-accent-cyan to-primary-500',
  },
];

// ── Recent Uploads ─────────────────────────────────────────
export const recentUploads = [
  { id: 1, name: 'Sarah_Johnson_Resume.pdf', date: '2 min ago', status: 'Processed', skills: ['React', 'Node.js'] },
  { id: 2, name: 'Michael_Chen_CV.pdf', date: '15 min ago', status: 'Processed', skills: ['Python', 'ML'] },
  { id: 3, name: 'Emily_Davis_Resume.docx', date: '1 hr ago', status: 'Processing', skills: ['Java', 'AWS'] },
  { id: 4, name: 'James_Wilson_CV.pdf', date: '2 hrs ago', status: 'Processed', skills: ['Go', 'Kubernetes'] },
  { id: 5, name: 'Priya_Sharma_Resume.pdf', date: '3 hrs ago', status: 'Processed', skills: ['Figma', 'UI/UX'] },
];

// ── Candidate Results ──────────────────────────────────────
export const candidates = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Senior Full-Stack Developer',
    avatar: null,
    initials: 'SJ',
    matchScore: 96,
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
    experience: '7 years',
    location: 'San Francisco, CA',
    shortlisted: false,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'ML Engineer',
    avatar: null,
    initials: 'MC',
    matchScore: 91,
    skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'SQL', 'Docker'],
    experience: '5 years',
    location: 'New York, NY',
    shortlisted: false,
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Cloud Architect',
    avatar: null,
    initials: 'ED',
    matchScore: 87,
    skills: ['AWS', 'Terraform', 'Kubernetes', 'Java', 'CI/CD', 'Python'],
    experience: '8 years',
    location: 'Seattle, WA',
    shortlisted: false,
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'DevOps Engineer',
    avatar: null,
    initials: 'JW',
    matchScore: 82,
    skills: ['Kubernetes', 'Go', 'Docker', 'Jenkins', 'AWS', 'Linux'],
    experience: '4 years',
    location: 'Austin, TX',
    shortlisted: false,
  },
  {
    id: 5,
    name: 'Priya Sharma',
    role: 'Product Designer',
    avatar: null,
    initials: 'PS',
    matchScore: 78,
    skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping', 'CSS', 'React'],
    experience: '6 years',
    location: 'Remote',
    shortlisted: false,
  },
];

// ── Suggested Queries ──────────────────────────────────────
export const suggestedQueries = [
  'Python developer with ML experience',
  'React + Node.js full-stack',
  'AWS Cloud Architect',
  'Senior DevOps with Kubernetes',
  'UI/UX designer who codes',
  'Data Engineer with Spark',
];

// ── Analytics placeholder data ─────────────────────────────
export const analyticsData = {
  topSkills: [
    { skill: 'Python', count: 482 },
    { skill: 'React', count: 391 },
    { skill: 'AWS', count: 347 },
    { skill: 'Node.js', count: 312 },
    { skill: 'Docker', count: 289 },
    { skill: 'TypeScript', count: 264 },
  ],
  matchesByDay: [
    { day: 'Mon', count: 24 },
    { day: 'Tue', count: 31 },
    { day: 'Wed', count: 28 },
    { day: 'Thu', count: 42 },
    { day: 'Fri', count: 38 },
    { day: 'Sat', count: 12 },
    { day: 'Sun', count: 9 },
  ],
};
