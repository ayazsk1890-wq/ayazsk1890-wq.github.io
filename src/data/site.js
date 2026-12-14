/**
 * ─────────────────────────────────────────────────────────────
 *  ALL OF YOUR CONTENT LIVES HERE.
 *  Edit this file to update the website — no component changes
 *  are needed for text, links, skills, projects or services.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Ayaz',
  displayName: 'AYAZ',
  role: 'Web Developer',
  tagline: 'I build modern, creative and responsive websites.',
  email: 'hello@ayaz.dev', // ← replace with your email
  location: 'Your City, Country', // ← replace
  availability: 'Available for new projects',
  year: 2026,

  /* Replace with a real portrait at public/profile.jpg and set:
     photo: '/profile.jpg'  */
  photo: '/profile-placeholder.svg',
  photoIsPlaceholder: true,

  nav: [
    { label: 'Home', href: '#home', section: 'home' },
    { label: 'Work', href: '#work', section: 'work' },
    { label: 'About', href: '#about', section: 'about' },
    { label: 'Contact', href: '#contact', section: 'contact' },
  ],

  labels: ['Web Development', 'UI Design', 'Creative Coding'],

  /* Social links — add your real profile URLs */
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
  ],
}

/* Section headings — index numbers, labels and display titles */
export const headings = {
  about: {
    index: '01',
    label: 'About me',
    lead: 'A developer’s eye,',
    accent: 'a designer’s touch.',
    description:
      'A little about how I work, what I care about and the kind of projects I love.',
  },
  skills: {
    index: '02',
    label: 'My skills',
    lead: 'The toolkit behind',
    accent: 'the craft.',
    description:
      'The technologies and disciplines I reach for when turning an idea into a finished site.',
  },
  work: {
    index: '03',
    label: 'Featured projects',
    lead: 'Selected work,',
    accent: 'built with care.',
    description:
      'A closer look at the interfaces, websites and experiments I’ve been building.',
  },
  services: {
    index: '04',
    label: 'Services',
    lead: 'What I can',
    accent: 'build for you.',
    description:
      'From a first sketch to a polished launch — here’s how I can help.',
  },
  contact: {
    index: '05',
    label: 'Contact',
    lead: 'Have an idea?',
    accent: 'Let’s make it real.',
  },
}

export const about = {
  lead: 'I’m Ayaz, a web developer who cares about how things look, feel and move.',
  paragraphs: [
    'I build modern, responsive websites from the first wireframe to the final interaction — clean structure underneath, thoughtful design on the surface. I like interfaces that feel effortless, load fast and work beautifully on every screen.',
    'When I’m not writing code, I’m usually studying type, motion and the small details that turn a good site into a memorable one.',
  ],
  facts: [
    { label: 'Based in', value: site.location },
    { label: 'Focus', value: 'Frontend, UI & motion' },
    { label: 'Status', value: site.availability },
  ],
}

export const skills = [
  {
    title: 'Frontend Engineering',
    description: 'Accessible, responsive builds with clean, maintainable code.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Responsive UI'],
  },
  {
    title: 'Interface & Motion',
    description: 'Design systems and interactions that feel considered.',
    items: ['UI Design', 'Design Systems', 'CSS Animation', 'Prototyping', 'Accessibility'],
  },
  {
    title: 'Tools & Workflow',
    description: 'A practical toolkit for shipping polished work.',
    items: ['Git & GitHub', 'Figma', 'VS Code', 'Netlify', 'Performance', 'SEO Basics'],
  },
]

export const projects = [
  {
    title: 'Project One',
    category: 'Web App',
    description:
      'A responsive web experience built around bold type, clear hierarchy and a frictionless flow.',
    tags: ['React', 'UI Design', 'API'],
    href: '#',
    art: 0,
    image: null,
  },
  {
    title: 'Project Two',
    category: 'Website',
    description:
      'An editorial website concept pairing warm colour, generous spacing and subtle scroll motion.',
    tags: ['Web Design', 'Animation', 'Responsive'],
    href: '#',
    art: 1,
    image: null,
  },
  {
    title: 'Project Three',
    category: 'Creative Build',
    description:
      'A creative front-end experiment exploring layout, interaction and the playful side of the web.',
    tags: ['Creative Coding', 'CSS', 'Concept'],
    href: '#',
    art: 2,
    image: null,
  },
]

export const services = [
  {
    title: 'Web Development',
    description:
      'Modern, responsive websites and front-end builds — from a single landing page to a complete multi-page site.',
    tags: 'React · JavaScript · CSS',
    icon: 'code',
  },
  {
    title: 'UI Design',
    description:
      'Clean, purposeful interfaces with a clear visual system, strong typography and a premium finish.',
    tags: 'Wireframes · UI · Design systems',
    icon: 'layout',
  },
  {
    title: 'Creative Development',
    description:
      'Scroll effects, micro-interactions and motion that give a site personality without slowing it down.',
    tags: 'CSS motion · SVG · Interaction',
    icon: 'sparkles',
  },
  {
    title: 'Performance & Polish',
    description:
      'Fast pages, accessible components and search-friendly structure — the details that make a build feel finished.',
    tags: 'Performance · A11y · SEO',
    icon: 'gauge',
  },
]

export const contact = {
  copy: 'Tell me a little about what you’re building. Whether it’s a new site, a redesign or a single page that needs to shine — my inbox is open.',
  formNote: 'This form opens your email app. No data is stored or sent anywhere else.',
  responseNote: 'Usually replies within 1–2 business days',
}
