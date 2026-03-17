import * as pdfjsLib from 'pdfjs-dist';

/**
 * Configure pdf.js worker.
 * We use the bundled worker from the pdfjs-dist package.
 */
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

/**
 * Known skills dictionary — used for skill extraction.
 * Extend this list as needed.
 */
const KNOWN_SKILLS = [
  // Programming languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'PHP',
  'Swift', 'Kotlin', 'Scala', 'R', 'MATLAB', 'Perl', 'Dart', 'Lua', 'SQL', 'HTML', 'CSS',
  // Frontend
  'React', 'Angular', 'Vue', 'Next.js', 'Nuxt', 'Svelte', 'jQuery', 'Bootstrap', 'Tailwind',
  'Redux', 'MobX', 'GraphQL', 'REST API', 'Webpack', 'Vite',
  // Backend
  'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Rails', 'Laravel',
  'ASP.NET', '.NET', 'Microservices',
  // Data / ML
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn',
  'NLP', 'Computer Vision', 'Data Science', 'Pandas', 'NumPy', 'Spark', 'Hadoop',
  'Data Analysis', 'Power BI', 'Tableau', 'ETL',
  // Cloud / DevOps
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins',
  'CI/CD', 'Linux', 'Git', 'GitHub', 'GitLab', 'Nginx',
  // Databases
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'DynamoDB', 'Firebase',
  'Oracle', 'SQL Server', 'Cassandra', 'Neo4j',
  // Mobile
  'React Native', 'Flutter', 'iOS', 'Android', 'SwiftUI',
  // Design / Other
  'Figma', 'Sketch', 'Adobe XD', 'UI/UX', 'Photoshop', 'Illustrator',
  'Agile', 'Scrum', 'Jira', 'Confluence', 'SDLC',
  'API', 'REST', 'SOAP', 'WebSocket', 'OAuth', 'JWT',
];

/**
 * Extract text from a PDF file using pdf.js
 * @param {File} file - The PDF file to parse
 * @returns {Promise<string>} - Extracted text content
 */
export async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => item.str).join(' ');
    fullText += pageText + '\n';
  }

  return fullText;
}

/**
 * Extract text from a plain text or doc file (reads as text).
 * For .doc/.docx, this is a best-effort plaintext extraction.
 * @param {File} file
 * @returns {Promise<string>}
 */
export async function extractTextFromFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result || '');
    reader.onerror = () => resolve('');
    reader.readAsText(file);
  });
}

/**
 * Parse a resume file and extract structured information.
 * @param {File} file - The resume file
 * @returns {Promise<object>} - Parsed resume data
 */
export async function parseResume(file) {
  let text = '';

  try {
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      text = await extractTextFromPDF(file);
    } else {
      text = await extractTextFromFile(file);
    }
  } catch (err) {
    console.error('Error parsing file:', err);
    text = '';
  }

  if (!text.trim()) {
    return {
      name: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' '),
      email: null,
      phone: null,
      skills: [],
      experience: null,
      education: null,
      rawText: '',
      parsed: false,
    };
  }

  return {
    name: extractName(text, file.name),
    email: extractEmail(text),
    phone: extractPhone(text),
    skills: extractSkills(text),
    experience: extractExperience(text),
    education: extractEducation(text),
    rawText: text.slice(0, 3000), // Keep first 3000 chars for preview
    parsed: true,
  };
}

/**
 * Extract candidate name — uses first line heuristic or filename fallback
 */
function extractName(text, fileName) {
  // Try first non-empty line (most resumes start with the name)
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  for (const line of lines.slice(0, 5)) {
    // A name line is typically 2-4 words, all capitalized or title case, no special chars
    const cleaned = line.replace(/\s+/g, ' ').trim();
    if (
      cleaned.length >= 3 &&
      cleaned.length <= 40 &&
      /^[A-Z][a-zA-Z.\- ]+$/.test(cleaned) &&
      cleaned.split(' ').length >= 2 &&
      cleaned.split(' ').length <= 4 &&
      !cleaned.includes('@')
    ) {
      return cleaned;
    }
  }

  // Fallback: derive from filename
  return fileName
    .replace(/\.[^/.]+$/, '')
    .replace(/[_-]/g, ' ')
    .replace(/resume|cv|curriculum\s*vitae/gi, '')
    .trim() || 'Unknown Candidate';
}

/**
 * Extract email address
 */
function extractEmail(text) {
  const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0] : null;
}

/**
 * Extract phone number
 */
function extractPhone(text) {
  const match = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  return match ? match[0] : null;
}

/**
 * Extract skills by matching against known skills dictionary
 */
function extractSkills(text) {
  const lowerText = text.toLowerCase();
  const found = [];

  for (const skill of KNOWN_SKILLS) {
    // Word-boundary matching (case-insensitive)
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(text) || lowerText.includes(skill.toLowerCase())) {
      found.push(skill);
    }
  }

  // Deduplicate
  return [...new Set(found)];
}

/**
 * Extract years of experience
 */
function extractExperience(text) {
  const patterns = [
    /(\d+)\+?\s*(?:years?|yrs?)\s*(?:of\s*)?(?:experience|exp)/i,
    /experience\s*:?\s*(\d+)\+?\s*(?:years?|yrs?)/i,
    /(\d+)\+?\s*(?:years?|yrs?)\s*(?:in|of)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return `${match[1]}+ years`;
    }
  }
  return null;
}

/**
 * Extract education info
 */
function extractEducation(text) {
  const degrees = [
    /(?:bachelor|b\.?s\.?|b\.?tech|b\.?e\.?|b\.?a\.?)[^.\n]{0,80}/i,
    /(?:master|m\.?s\.?|m\.?tech|m\.?e\.?|m\.?a\.?|mba)[^.\n]{0,80}/i,
    /(?:ph\.?d|doctorate)[^.\n]{0,80}/i,
  ];

  for (const pattern of degrees) {
    const match = text.match(pattern);
    if (match) {
      return match[0].trim().slice(0, 100);
    }
  }
  return null;
}
