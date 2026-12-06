// ─────────────────────────────────────────────────────────────
// Central profile config. Replace every value marked TODO / YOUR_*.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: 'Roshan Cheeyapana',
  brandShort: 'RC',
  role: 'Cloud Solutions Architect | DevOps Engineer | Full-Stack Developer',
  eyebrow: 'CLOUD • DEVOPS • FULL-STACK',
  heroHeading: 'Building secure cloud infrastructure and scalable applications.',
  supporting:
    'I design, automate, and build secure, scalable cloud infrastructure and modern applications across AWS, Azure, and Google Cloud.',
  intro: [
    "I'm a Cloud Solutions Architect and Full-Stack Developer with 6+ years of experience designing, building, automating, and operating cloud infrastructure and web applications. I help businesses turn ideas into reliable products through cloud architecture, DevOps automation, secure deployments, and end-to-end application development.",
    'I work across the complete delivery lifecycle—from architecture and development to CI/CD, deployment, monitoring, and production support.',
  ],
  about:
    "I'm a technology professional focused on cloud architecture, DevOps engineering, and full-stack application development. I enjoy solving infrastructure and application challenges, improving deployment workflows, and building systems that are secure, scalable, maintainable, and cost-aware.",
  capabilities: ['AWS', 'Azure', 'GCP', 'DevOps', 'React'],

  // Optional details
  experience: '6+ years',
  availability: 'Available for freelance and contract opportunities',
  location: 'Bengaluru, India', // set to '' to hide
  showHourlyRate: false, // set true to display the rate below
  hourlyRate: '$10/hr',

  // Optional profile photo: put a file in public/images/ and set e.g. '/images/profile-cutout.png'.
  // Leave empty to show a monogram card instead of a photo.
  photo: `${import.meta.env.BASE_URL}images/profile-cutout.png`,
  photoAlt: 'Portrait of Roshan Cheeyapana',
  heroRoles: [['Cloud', 'Architect'], ['DevOps', 'Engineer'], ['Full-Stack', 'Developer'], ['Scalable', 'Systems']],

  // Contact + social. Entries that still start with YOUR_ are shown as
  // "placeholder" and are not rendered as clickable links.
  email: 'cheeyapanaroshan@gmail.com',
  phone: '+91 94828 64453',
  whatsapp: '919482864453', // digits only, with country code
  linkedin: 'YOUR_LINKEDIN_URL',
  github: 'YOUR_GITHUB_URL',
  upwork: 'YOUR_UPWORK_URL',

  // Optional form service endpoint (e.g. Formspree). Can also be set with
  // the VITE_FORM_ENDPOINT environment variable. Leave empty to use mailto.
  formEndpoint: '',
}

// Logos shown under the hero buttons (files in public/images/tech/). Edit freely.
export const techLogos = [
  { name: 'AWS', file: 'aws.svg', showLabel: false },
  { name: 'Azure', file: 'azure.svg' },
  { name: 'Google Cloud', file: 'gcp.svg' },
  { name: 'Docker', file: 'docker.svg' },
  { name: 'Kubernetes', file: 'kubernetes.svg' },
  { name: 'Jenkins', file: 'jenkins.svg' },
  { name: 'GitHub', file: 'github.svg' },
]

// Client-facing strip under the hero. Qualitative, based on Resume.pdf: no invented metrics.
export const heroBenefits = [
  { icon: 'ShieldCheck', title: 'Secure by design', text: 'Least-privilege access, encryption, and network segmentation built in.' },
  { icon: 'Workflow', title: 'Automated delivery', text: 'CI/CD and Terraform for repeatable, low-risk releases.' },
  { icon: 'PiggyBank', title: 'Cost-aware cloud', text: 'Right-sized resources and architecture reviewed for cost.' },
  { icon: 'LifeBuoy', title: 'Production support', text: 'Monitoring and alerting that catch problems early.' },
]

// Contact is by email (no on-page form).
export const contactHref = `mailto:${profile.email}`
export const contactLinks = [
  { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'Mail' },
  { id: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}`, icon: 'Phone' },
  { id: 'whatsapp', label: 'WhatsApp', value: profile.phone, href: `https://wa.me/${profile.whatsapp}`, icon: 'MessageCircle' },
]

export const isPlaceholder = (v) => !v || v.startsWith('YOUR_')

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'profile', label: 'Profile' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
]

export const processSteps = [
  { title: 'Discover', text: 'Understand goals, requirements, and constraints.' },
  { title: 'Plan', text: 'Define architecture, tools, security, and delivery milestones.' },
  { title: 'Build', text: 'Develop, automate, test, and deploy.' },
  { title: 'Improve', text: 'Monitor, document, optimize, and support.' },
]
