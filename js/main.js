/*
 * Builds the data-driven parts of the page from window.SITE_CONFIG
 * (js/site-config.js) and wires up the navigation, project filters and the
 * "Copy email" button.
 */
(() => {
  const config = window.SITE_CONFIG;
  if (!config) return;
  const { links } = config;

  const ICONS = {
    github:
      '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
    linkedin:
      '<path fill="currentColor" stroke="none" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9Z"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    instagram:
      '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/>',
    download: '<path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    frontend: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    backend: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>',
    data: '<path d="M12 3 21 12 12 21 3 12Z"/>',
  };

  // Small DOM helper: el('a', { href: '#', class: 'x' }, 'text', child)
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === false || value == null) continue;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child);
    }
    return node;
  }

  function icon(name, className = 'icon') {
    const span = document.createElement('span');
    span.innerHTML = `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
    return span.firstChild;
  }

  const newTabNote = () => el('span', { class: 'visually-hidden', text: ' (opens in a new tab)' });

  function externalLink(href, attrs, ...children) {
    return el('a', { href, target: '_blank', rel: 'noopener noreferrer', ...attrs }, ...children, newTabNote());
  }

  const fill = (selector, ...nodes) => {
    const target = document.querySelector(selector);
    if (target) target.replaceChildren(...nodes);
    return target;
  };

  /* ---------- Hero ---------- */

  document.querySelectorAll('[data-link="cv"]').forEach((a) => {
    if (links.cv) a.href = links.cv;
    else a.hidden = true;
  });

  const socials = [
    { key: 'github', label: 'GitHub', href: links.github },
    { key: 'linkedin', label: 'LinkedIn', href: links.linkedin },
    { key: 'email', label: 'Email', href: links.email && `mailto:${links.email}` },
  ].filter((s) => s.href);

  fill(
    '[data-social]',
    ...socials.map((s) =>
      el(
        'li',
        {},
        s.key === 'email'
          ? el('a', { class: 'icon-btn', href: s.href, 'aria-label': `Email ${links.email}` }, icon(s.key))
          : externalLink(s.href, { class: 'icon-btn', 'aria-label': `${config.profile.name} on ${s.label}` }, icon(s.key)),
      ),
    ),
  );
  const caption = document.querySelector('[data-social-caption]');
  if (caption) caption.textContent = socials.map((s) => s.label).join(' · ');

  fill(
    '[data-stats]',
    ...config.stats.map((s) => el('div', { class: 'stat' }, el('dt', { text: s.label }), el('dd', { text: s.value }))),
  );

  /* ---------- Projects ---------- */

  function projectThumb(project) {
    const thumb = el('div', { class: 'project-thumb' });
    if (project.badge) thumb.append(el('span', { class: 'project-badge', text: project.badge }));
    if (project.thumbnail) {
      thumb.append(
        el('img', {
          src: `assets/projects/${project.slug}.webp`,
          alt: `Screenshot of ${project.title}`,
          loading: 'lazy',
          decoding: 'async',
          width: 1280,
          height: 800,
        }),
      );
    } else {
      // Placeholder until a screenshot exists: a small browser window with the project name.
      thumb.append(
        el(
          'div',
          { class: 'thumb-fallback', 'aria-hidden': 'true' },
          el('div', { class: 'thumb-bar' }, el('span'), el('span'), el('span')),
          el('div', { class: 'thumb-screen' }, el('span', { class: 'thumb-name', text: project.title })),
        ),
      );
    }
    return thumb;
  }

  function projectCard(project) {
    const metaRight = [project.year, project.featured && project.liveLabel].filter(Boolean).join(' · ');
    const metrics = (project.metrics || []).filter((m) => m.value);

    const actions = el('div', { class: 'project-actions' });
    if (project.live) {
      actions.append(
        externalLink(
          project.live,
          { class: 'btn btn-primary btn-sm', 'aria-label': `${project.title}: live site (opens in a new tab)` },
          project.featured ? 'Live site ' : 'Live ',
          el('span', { 'aria-hidden': 'true', text: '↗' }),
        ),
      );
    }
    if (project.caseStudy) {
      actions.append(el('a', { class: 'btn btn-ghost btn-sm', href: project.caseStudy, 'aria-label': `${project.title}: case study` }, 'Case study'));
    }
    if (project.github) {
      actions.append(
        externalLink(project.github, { class: 'btn btn-ghost btn-sm', 'aria-label': `${project.title}: source code on GitHub (opens in a new tab)` }, 'GitHub'),
      );
    }

    return el(
      'article',
      {
        class: `project-card${project.featured ? ' is-featured' : ''}`,
        'data-categories': (project.categories || []).join(' '),
      },
      projectThumb(project),
      el(
        'div',
        { class: 'project-body' },
        (project.role || metaRight) &&
          el(
            'p',
            { class: 'project-meta' },
            el('span', { class: 'project-role', text: project.role || '' }),
            el('span', { class: 'project-year', text: metaRight }),
          ),
        el('h3', { class: 'project-title', text: project.title }),
        el('p', { class: 'project-desc', text: project.description }),
        metrics.length > 0 &&
          el(
            'dl',
            { class: 'project-metrics' },
            metrics.map((m) => el('div', {}, el('dt', { text: m.label }), el('dd', { text: m.value }))),
          ),
        el('ul', { class: 'tag-list', 'aria-label': 'Built with' }, project.tags.map((t) => el('li', { text: t }))),
        actions,
      ),
    );
  }

  const featured = config.projects.find((p) => p.featured);
  const orderedProjects = featured ? [featured, ...config.projects.filter((p) => p !== featured)] : config.projects;
  const grid = fill('[data-projects]', ...orderedProjects.map((p) => projectCard(featured === p ? p : { ...p, featured: false })));

  /* ---------- Project filters ---------- */

  const filterBox = document.querySelector('[data-filters]');
  const emptyNote = document.querySelector('[data-filter-empty]');
  if (filterBox && grid) {
    const filters = [{ id: 'all', label: 'All' }, ...(config.projectFilters || [])];
    const buttons = filters.map((f) =>
      el('button', { class: 'filter-chip', type: 'button', 'aria-pressed': f.id === 'all' ? 'true' : 'false', 'data-filter': f.id, text: f.label }),
    );
    filterBox.replaceChildren(...buttons);
    filterBox.addEventListener('click', (event) => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      const id = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      let shown = 0;
      grid.querySelectorAll('.project-card').forEach((card) => {
        const match = id === 'all' || card.dataset.categories.split(' ').includes(id);
        card.hidden = !match;
        if (match) shown++;
      });
      grid.classList.toggle('is-filtered', id !== 'all');
      if (emptyNote) emptyNote.hidden = shown > 0;
    });
  }

  /* ---------- Skills ---------- */

  fill(
    '[data-skills]',
    ...config.skills.map((group) =>
      el(
        'article',
        { class: 'skill-card' },
        el('div', { class: 'skill-head' }, el('span', { class: 'skill-icon' }, icon(group.icon)), el('h3', { text: group.group })),
        el('p', { class: 'skill-blurb', text: group.blurb }),
        el(
          'ul',
          { class: 'chip-list' },
          group.items.map((item) =>
            el(
              'li',
              { class: `chip${item.daily ? ' is-daily' : ''}` },
              item.name,
              item.daily && el('span', { class: 'visually-hidden', text: ' (used every day)' }),
            ),
          ),
        ),
      ),
    ),
  );

  /* ---------- Journey ---------- */

  fill(
    '[data-journey]',
    ...config.journey.map((step) =>
      el('li', { class: 'timeline-item' }, el('span', { class: 'timeline-year', text: step.year }), el('h3', { text: step.title }), el('p', { text: step.text })),
    ),
  );
  const quote = document.querySelector('[data-quote]');
  if (quote && config.quote) {
    quote.querySelector('[data-quote-text]').textContent = config.quote;
    quote.hidden = false;
  }

  /* ---------- Contact ---------- */

  const emailBox = document.querySelector('[data-email-box]');
  if (emailBox && links.email) {
    emailBox.querySelector('[data-email-text]').textContent = links.email;
    emailBox.hidden = false;
    const button = emailBox.querySelector('[data-copy-email]');
    const statusNode = emailBox.querySelector('[data-copy-status]');
    let resetTimer = 0;
    button.addEventListener('click', async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(links.email);
        copied = true;
      } catch {
        // Older browsers or insecure origins: fall back to a temporary text field.
        const field = el('textarea', { readonly: true, class: 'visually-hidden' });
        field.value = links.email;
        document.body.append(field);
        field.select();
        try { copied = document.execCommand('copy'); } catch { copied = false; }
        field.remove();
      }
      button.textContent = copied ? 'Copied!' : 'Copy failed';
      statusNode.textContent = copied ? 'Email address copied to clipboard' : 'Could not copy, please select the address';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        button.textContent = 'Copy email';
        statusNode.textContent = '';
      }, 2000);
    });
  }

  function contactLink({ href, iconName, title, sub, primary, download }) {
    const inner = [
      el('span', { class: 'contact-link-icon' }, icon(iconName)),
      el('span', { class: 'contact-link-text' }, el('strong', { text: title }), sub && el('span', { text: sub })),
      icon(primary ? 'download' : 'arrow', 'icon contact-link-arrow'),
    ];
    const attrs = { class: `contact-link${primary ? ' is-primary' : ''}` };
    const link = download ? el('a', { href, download: true, ...attrs }, ...inner) : externalLink(href, attrs, ...inner);
    return el('li', {}, link);
  }

  const githubHandle = links.github && links.github.replace(/\/+$/, '').split('/').pop();
  fill(
    '[data-contact-links]',
    ...[
      links.cv && { href: links.cv, iconName: 'download', title: 'Download CV', sub: config.cvNote, primary: true, download: true },
      links.linkedin && { href: links.linkedin, iconName: 'linkedin', title: 'LinkedIn', sub: config.profile.fullName },
      links.github && { href: links.github, iconName: 'github', title: 'GitHub', sub: githubHandle && `@${githubHandle}` },
      links.instagram && { href: links.instagram, iconName: 'instagram', title: 'Instagram', sub: links.instagramHandle },
    ]
      .filter(Boolean)
      .map(contactLink),
  );

  /* ---------- Footer & structured data ---------- */

  document.querySelectorAll('[data-year]').forEach((node) => (node.textContent = new Date().getFullYear()));

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: config.profile.fullName,
    alternateName: config.profile.name,
    jobTitle: config.profile.jobTitle,
    url: config.profile.url,
    address: { '@type': 'PostalAddress', addressLocality: config.profile.location, addressCountry: 'ID' },
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Institut Teknologi Sepuluh Nopember' },
    sameAs: [links.linkedin, links.github, links.instagram].filter(Boolean),
  };
  if (links.email) person.email = `mailto:${links.email}`;
  document.head.append(el('script', { type: 'application/ld+json', text: JSON.stringify(person) }));

  /* ---------- Navigation ---------- */

  const nav = document.querySelector('.site-nav');
  const toggle = nav && nav.querySelector('.nav-toggle');
  const menu = nav && nav.querySelector('#nav-menu');
  if (toggle && menu) {
    const desktop = matchMedia('(min-width: 900px)');
    const setOpen = (open, { returnFocus = false } = {}) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) menu.querySelector('a').focus();
      else if (returnFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false, { returnFocus: true });
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target)) setOpen(false);
    });
    // Closing on the way to desktop keeps the menu from staying open in the background.
    const onBreakpoint = () => desktop.matches && setOpen(false);
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
    else desktop.addListener(onBreakpoint);
  }
})();
