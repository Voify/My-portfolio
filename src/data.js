// ============================================================
// EDIT THIS FILE to change your site content.
// Replace the example values with your own.
// ============================================================

export const profile = {
  name: 'Mithun Minsara',
  yearsExperience: 5,
  projectsCompleted: 60,
  interests: 'Typography, colour, cinema, interactive design',
  email: 'mithunwork2010@gmail.com',
  cv: '/Mithun-Minsara-CV.pdf', // place the PDF in /public
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/yourhandle' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/yourhandle' },
    { label: 'GitHub', href: 'https://github.com/yourhandle' },
    { label: 'WhatsApp', href: 'https://wa.me/94702685025' },
  ],
}

export const disciplines = [
  { title: 'Graphic Design', text: 'Impactful visual identities, posters, branding, and digital graphics.' },
  { title: 'Video Editing', text: 'Footage shaped into engaging stories through editing, transitions, colour grading, and motion.' },
  { title: 'Web Development', text: 'Modern, responsive, interactive websites with attention to detail and user experience.' },
]

export const tools = [
  {
    category: 'Graphic Design',
    items: [
      { name: 'Adobe Photoshop', note: 'Retouching, compositing and texture work' },
      { name: 'Adobe Illustrator', note: 'Logos, icons and vector identity systems' },
      { name: 'Adobe Lightroom', note: 'Colour and tone for photography' },
      { name: 'Figma', note: 'Layouts, interface design and shared files' },
    ],
  },
  {
    category: 'Video Editing & Motion',
    items: [
      { name: 'Adobe Premiere Pro', note: 'Cuts, timelines and multi-camera edits' },
      { name: 'Adobe After Effects', note: 'Motion graphics and title sequences' },
      { name: 'DaVinci Resolve', note: 'Colour grading and final finishing' },
      { name: 'CapCut', note: 'Fast, social-first edits' },
    ],
  },
  {
    category: 'Web Development',
    items: [
      { name: 'Visual Studio Code', note: 'The editor behind every project' },
      { name: 'React', note: 'Component-based interfaces' },
      { name: 'Tailwind CSS', note: 'Utility-first styling on a tight spacing system' },
      { name: 'Git & GitHub', note: 'Version control and deployment' },
    ],
  },
]

// ============================================================
// PROJECTS
// Add, remove or edit entries here. Each one appears in its
// category automatically. Keep `category` spelled exactly as:
// 'Graphic Design', 'Video Editing' or 'Web Development'.
// ============================================================

export const works = [

  // ---------- GRAPHIC DESIGN ----------
  {
    id: 'business-poster',
    title: 'Business Poster',
    category: 'Graphic Design',
    tools: ['Photoshop', 'Illustrator'],
    description: 'A set of event posters built on one grid and a two-colour system.',
    image: '/images/1.jpeg',
    full: '/images/1.jpeg',
  },
  {
    id: 'class-file-1',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class.',
    image: '/images/2.jpeg',
    full: '/images/2.jpeg',
  },
  {
    id: 'banner-designs',
    title: 'Banner Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'Banner designs for various uses.',
    image: '/images/3.jpeg',
    full: '/images/3.jpeg',
  },
  {
    id: 'class-file-2',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class.',
    image: '/images/4.jpeg',
    full: '/images/4.jpeg',
  },
  {
    id: 'class-file-3',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class.',
    image: '/images/5.jpeg',
    full: '/images/5.jpeg',
  },
  {
    id: 'class-file-4',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class.',
    image: '/images/6.jpeg',
    full: '/images/6.jpeg',
  },
  {
    id: 'cv-template',
    title: 'CV Template Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'CV template designed for a person.',
    image: '/images/7.jpeg',
    full: '/images/7.jpeg',
  },
  {
    id: 'social-travel',
    title: 'Social Media Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'Social media poster created for a travel agency.',
    image: '/images/8.jpeg',
    full: '/images/8.jpeg',
  },
  {
    id: 'social-entertainment',
    title: 'Social Media Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'Social media poster created for entertainment purposes.',
    image: '/images/9.jpeg',
    full: '/images/9.jpeg',
  },

  // ---------- VIDEO EDITING ----------
  {
    id: 'city-pulse',
    title: 'City Pulse Cinematic Edit',
    category: 'Video Editing',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    description: 'A two-minute city film with a graded, low-contrast look.',
    image: '/images/leo.PNG',
    video: '/videos/leo.mp4',
  },
  {
    id: 'poya-video',
    title: 'Simple Poya Video',
    category: 'Video Editing',
    tools: ['Premiere Pro'],
    description: 'A simple poya video made with Premiere Pro.',
    image: '/images/madin.PNG',
    video: '/videos/madin.mp4',
  },

  // ---------- WEB DEVELOPMENT ----------
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    category: 'Web Development',
    tools: ['React', 'Tailwind CSS'],
    description: 'A portfolio website with a fast, animated layout.',
    image: '/images/mithun.PNG',
    url: 'https://mithunminsara.vercel.app',
  },
  {
    id: 'clothing-brand',
    title: 'Clothing Brand (E-commerce)',
    category: 'Web Development',
    tools: ['React', 'Vite'],
    description: 'A complete e-commerce website.',
    image: '/images/inkpulse.png',
    url: 'https://inkpulselk.netlify.app',
  },
  {
    id: 'jewelry-brand',
    title: 'Jewelry Brand (E-commerce)',
    category: 'Web Development',
    tools: ['React', 'Vite', 'SQL'],
    description: 'A complete e-commerce website.',
    image: '/images/anju.png',
    url: 'https://anjucrafts.netlify.app',
  },
]


export const services = [
  { title: 'Graphic Design', text: 'Identities and visuals that hold up across print and screen.', items: ['Brand identity', 'Posters and print', 'Social media designs', 'Promotional graphics'] },
  { title: 'Video Editing', text: 'Edits with rhythm, colour and motion that keep people watching.', items: ['Cinematic edits', 'Promotional videos', 'Social media cuts', 'Motion graphics'] },
  { title: 'Web Development', text: 'Fast, responsive sites and apps built with care for detail.', items: ['Portfolio websites', 'Business websites', 'Landing pages', 'Web applications'] },
]

// ============================================================
// SOFTWARE LOOP. Logo files live in /public/tools.
// ============================================================

export const loopIcons = [
  { name: 'Adobe Photoshop', src: '/tools/photoshop.svg' },
  { name: 'Adobe Illustrator', src: '/tools/illustrator.svg' },
  { name: 'Adobe Lightroom', src: '/tools/lightroom.svg' },
  { name: 'Figma', src: '/tools/figma.svg' },
  { name: 'Adobe Premiere Pro', src: '/tools/premiere-pro.svg' },
  { name: 'Adobe After Effects', src: '/tools/after-effects.svg' },
  { name: 'DaVinci Resolve', src: '/tools/davinci-resolve.svg' },
  { name: 'CapCut', src: '/tools/capcut.svg' },
  { name: 'Visual Studio Code', src: '/tools/vscode.svg' },
  { name: 'React', src: '/tools/react.svg' },
  { name: 'Tailwind CSS', src: '/tools/tailwind.svg' },
  { name: 'Git', src: '/tools/git.svg' },
]