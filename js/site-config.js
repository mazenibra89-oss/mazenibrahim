/*
 * All of the site's data lives here: links, email, numbers, projects, skills
 * and journey. Edit this file; js/main.js turns it into the page.
 *
 * Search for "TODO(mazen):" to find everything that still needs real data.
 * Anything left empty ('' or []) is hidden on the page instead of showing a
 * placeholder, so the site never shows made-up information.
 */
window.SITE_CONFIG = {
  profile: {
    name: 'Mazen Ibrahim',
    fullName: 'Muhammad Mazen Ibrahim',
    jobTitle: 'Fullstack Web Developer',
    location: 'Surabaya',
    url: 'https://mazenibrahim.site/',
  },

  links: {
    // TODO(mazen): put your real email here. While it is empty, the email
    // field, "Copy email" button and email icon stay hidden.
    email: '',
    // TODO(mazen): add cv.pdf to the root of this repo (next to index.html).
    // Until then every "Download CV" button leads to a missing file.
    cv: '/cv.pdf',
    // TODO(mazen): confirm this is the GitHub profile you want to show
    // (taken from this repo's GitHub account).
    github: 'https://github.com/mazenibra89-oss',
    linkedin: 'https://www.linkedin.com/in/muhammad-mazen-ibrahim-974751364',
    instagram: 'https://instagram.com/m.ibraa6',
    instagramHandle: '@m.ibraa6',
  },

  // Small "last updated" note under the Download CV button. Empty hides it.
  // TODO(mazen): e.g. 'PDF · updated Nov 2026' once cv.pdf is added.
  cvNote: '',

  // The three numbers under the hero. Keep them to things a visitor can check.
  stats: [
    { value: '5', label: 'Live projects' },
    { value: '3+', label: 'Years building' },
    { value: 'ITS', label: "Information Systems '25" },
  ],

  // Project filters, in display order. 'all' is always shown first.
  projectFilters: [
    { id: 'web', label: 'Web App' },
    { id: 'data', label: 'Data' },
    { id: 'client', label: 'Client' },
  ],

  /*
   * Projects. The first one with featured: true gets the large card.
   *   slug       file name for the screenshot: assets/projects/<slug>.webp
   *   thumbnail  set to true once that screenshot exists; until then a
   *              neat placeholder is drawn instead (no broken image).
   *   role/year  e.g. 'Solo · Fullstack' and '2024'; empty hides them.
   *   github     repo link; empty hides the GitHub button.
   *   metrics    result numbers for the featured card; entries with an
   *              empty value are hidden.
   *   categories which filters show the project: web, data, client.
   */
  projects: [
    {
      slug: 'tsf-event',
      title: 'TSF Event Platform',
      featured: true,
      badge: 'Client project',
      // TODO(mazen): your role on TSF (e.g. 'Frontend Lead') and the year.
      role: '',
      year: '',
      description:
        'Summit festival platform with interactive schedules, ticketing integration and a smooth participant experience.',
      tags: ['React', 'Tailwind'],
      live: 'https://tdcsummitfest.net',
      liveLabel: 'tdcsummitfest.net',
      github: '',
      // TODO(mazen): link to a write-up of the project; empty hides "Case study".
      caseStudy: '',
      // TODO(mazen): fill in real results (e.g. visitors, Lighthouse score,
      // delivery time). Metrics with an empty value are not shown.
      metrics: [
        { value: '', label: 'visitors' },
        { value: '', label: 'Lighthouse' },
        { value: '', label: 'delivery' },
      ],
      thumbnail: false, // TODO(mazen): add assets/projects/tsf-event.webp, then set true
      categories: ['client', 'web'],
    },
    {
      slug: 'pos-system',
      title: 'POS System',
      role: '', // TODO(mazen): e.g. 'Solo · Fullstack'
      year: '', // TODO(mazen)
      description: 'Point-of-sale system with real-time transactions and a clean, intuitive interface.',
      tags: ['React', 'Tailwind', 'Node.js'],
      live: 'https://ibra-pos.vercel.app/',
      github: '', // TODO(mazen): repo link
      thumbnail: false, // TODO(mazen): add assets/projects/pos-system.webp, then set true
      categories: ['web'],
    },
    {
      slug: 'booking-system',
      title: 'Booking System',
      role: '', // TODO(mazen)
      year: '', // TODO(mazen)
      description: 'Court booking with real-time availability and a smooth, responsive interface.',
      tags: ['React', 'D3.js', 'Chart.js'],
      live: 'https://arenabooking-theta.vercel.app/',
      github: '', // TODO(mazen): repo link
      thumbnail: false, // TODO(mazen): add assets/projects/booking-system.webp, then set true
      categories: ['web', 'data'],
    },
    {
      slug: 'e-commerce',
      title: 'E-Commerce',
      role: '', // TODO(mazen)
      year: '', // TODO(mazen)
      description: 'Fast, clean storefront with Firebase and Mapbox delivery maps.',
      tags: ['React', 'Firebase', 'Mapbox'],
      live: 'https://ibracommerce.vercel.app/',
      github: '', // TODO(mazen): repo link
      thumbnail: false, // TODO(mazen): add assets/projects/e-commerce.webp, then set true
      categories: ['web'],
    },
    {
      slug: 'lapor-rt-rw',
      title: 'Lapor RT/RW',
      role: '', // TODO(mazen)
      year: '', // TODO(mazen)
      description: 'Community reporting platform with a structured status workflow.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://laporbos-psi.vercel.app/',
      github: '', // TODO(mazen): repo link
      thumbnail: false, // TODO(mazen): add assets/projects/lapor-rt-rw.webp, then set true
      categories: ['web'],
    },
  ],

  // Skill groups. daily: true draws the red "used every day" border.
  // TODO(mazen): check which tools you really use daily, and add or remove tools.
  skills: [
    {
      group: 'Frontend',
      icon: 'frontend',
      blurb: 'Responsive, accessible interfaces.',
      items: [
        { name: 'React', daily: true },
        { name: 'Tailwind', daily: true },
        { name: 'JavaScript', daily: true },
        { name: 'TypeScript' },
        { name: 'HTML/CSS' },
      ],
    },
    {
      group: 'Backend',
      icon: 'backend',
      blurb: 'APIs, auth, databases, deploys.',
      items: [
        { name: 'Node.js', daily: true },
        { name: 'Firebase' },
        { name: 'Vercel' },
      ],
    },
    {
      group: 'Data',
      icon: 'data',
      blurb: 'From raw data to dashboards.',
      items: [
        { name: 'Python', daily: true },
        { name: 'SQL' },
        { name: 'D3.js' },
        { name: 'Chart.js' },
      ],
    },
  ],

  journey: [
    { year: '2022', title: 'Started the journey', text: 'Began learning HTML, CSS and the basics of JavaScript.' },
    { year: '2023', title: 'First freelance project', text: 'Built a custom landing page for a local coffee shop.' },
    {
      year: '2024',
      title: 'Web and data science',
      text: 'Went deep into the React ecosystem and data analytics, and built several single-page apps.',
    },
    {
      year: '2025',
      title: 'Institut Teknologi Sepuluh Nopember',
      text: 'Accepted into the Bachelor of Information Systems programme.',
    },
  ],

  quote:
    'My philosophy is simple: write clean code, combine data intelligence with user-centric design, and never stop learning.',
};
