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

  // ---------- 01 GRAPHIC DESIGN ----------
  // image: thumbnail shown on the card   (put file in /public/works/)
  // full:  larger image shown on click  (optional)

  {
    id: 'night-market',
    title: 'Business Poster',
    category: 'Graphic Design',
    tools: ['Photoshop', 'Illustrator'],
    description: 'A set of event posters built on one grid and a two-colour system.',
    image: '/images/1.jpeg',        // REPLACE
    full: '/images/1.jpeg',    // REPLACE
  },
  {
    id: 'lumen',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class',
    image: '/images/2.jpeg',               // REPLACE
    full: '/images/2.jpeg',           // REPLACE
  },

    {
    id: 'lumen',
    title: 'Banner Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class',
    image: '/images/3.jpeg',               // REPLACE
    full: '/images/3.jpeg',           // REPLACE
  },

    {
    id: 'lumen',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class',
    image: '/images/4.jpeg',               // REPLACE
    full: '/images/4.jpeg',           // REPLACE
  },

      {
    id: 'lumen',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class',
    image: '/images/5.jpeg',               // REPLACE
    full: '/images/5.jpeg',           // REPLACE
  },

        {
    id: 'lumen',
    title: 'Class File Design',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'A file designed for a class',
    image: '/images/6.jpeg',               // REPLACE
    full: '/images/6.jpeg',           // REPLACE
  },

          {
    id: 'lumen',
    title: 'CV Template Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'CV Template designed for a person',
    image: '/images/7.jpeg',               // REPLACE
    full: '/images/7.jpeg',           // REPLACE
  },

            {
    id: 'lumen',
    title: 'Social Media Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'Social media poster created for a travel agency',
    image: '/images/8.jpeg',               // REPLACE
    full: '/images/8.jpeg',           // REPLACE
  },

              {
    id: 'lumen',
    title: 'Social Media Designs',
    category: 'Graphic Design',
    tools: ['Illustrator', 'Figma'],
    description: 'Social media poster created for entertaintment purpose',
    image: '/images/9.jpeg',               // REPLACE
    full: '/images/9.jpeg',           // REPLACE
  },

  // ---------- 02 VIDEO EDITING ----------
  // image: poster frame shown on the card  (put file in /public/works/)
  // video: your video file in /public/works/  (MP4, a few tens of MB at most)
  // embed: a YouTube or Vimeo link. Use either video or embed, not both.

  {
    id: 'city-pulse',
    title: 'City Pulse Cinematic Edit',
    category: 'Video Editing',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    description: 'A two-minute city film with a graded, low-contrast look.',
    image: '/images/leo.PNG',   // REPLACE
    video: '/videos/leo.mp4',          // REPLACE
    // embed: 'https://www.youtube.com/embed/VIDEO_ID',
  },
  {
    id: 'launch-reel',
    title: 'Simple Poya Video',
    category: 'Video Editing',
    tools: ['Premiere Pro'],
    description: 'A simple poya video made with pr',
    image: '/images/madin.PNG',  // REPLACE
    video: '/videos/madin.mp4',      // REPLACE
    // embed: 'https://vimeo.com/...',       // or a Vimeo link
  },

  // ---------- 03 WEB DEVELOPMENT ----------
  // url: your live site. The whole card opens it in a new tab.
  // image: screenshot shown on the card  (put file in /public/images/)

  {
    id: 'atelier',
    title: 'Portfolio Website',
    category: 'Web Development',
    tools: ['React', 'Tailwind CSS',],
    description: 'A portfolio for an architecture studio with a fast, animated layout.',
    image: '/images/mithun.png',             // REPLACE
    url: 'https://mithunminsara.vercel.app',              // REPLACE
  },
  {
    id: 'northwind',
    title: 'Clothing Brand(e-commerce)',
    category: 'Web Development',
    tools: ['React', 'Vite'],
    description: 'A complete e-commerce website',
    image: '/images/inkpulse.png',           // REPLACE
    url: 'https://inkpulselk.netlify.app',              // REPLACE
  },
    {
    id: 'northwind',
    title: 'jewelry Brand(e-commerce)',
    category: 'Web Development',
    tools: ['React', 'Vite','SQL'],
    description: 'A complete e-commerce website',
    image: '/images/anju.png',           // REPLACE
    url: 'https://anjucrafts.netlify.app',              // REPLACE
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