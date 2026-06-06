/* ═══════════════════════════════════════════════════════════
   Claymorphism Portfolio — Complete JavaScript
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Default Settings ─── */
  const DEFAULT_SETTINGS = {
    hero_status: 'Available for collaborations',
    hero_name: 'Your Name',
    hero_heading_line1: "Hello, I'm a",
    hero_heading_highlight: 'Creative',
    hero_subtitle: '2nd Year Business Computing · Business Information Systems',
    hero_description: 'Turning complex business challenges into elegant digital solutions — with creativity and curiosity.',
    hero_tags: 'Business Computing,BIS Specialist,Problem Solver,Design Thinker',
    about_intro: "The best solutions live at the crossroads of creativity, business insight, and technology. Here's what drives me.",
    about_journey1_title: 'Business Computing, BSc',
    about_journey1_subtitle: '2nd Year Student',
    about_journey1_desc: 'Exploring the intersection of business strategy and computing technology — learning how systems thinking transforms organizations.',
    about_journey2_title: 'Business Information Systems',
    about_journey2_subtitle: 'Specialization',
    about_journey2_desc: 'Deep diving into data management, enterprise systems, and how information flows drive real-world business decisions.',
    about_journey3_title: "Where I'm Headed",
    about_journey3_subtitle: 'Future Goals',
    about_journey3_desc: 'Aspiring to bridge business needs and technology solutions — creating systems that are functional yet delightful to use.',
    about_quote: 'Technology is best when it brings people together — and business is best when it empowers them.',
    skills_heading: 'good',
    skills_tools: 'SQL,Python,Excel,Power BI,Tableau,HTML/CSS,JavaScript,React,Figma,UML,Agile/Scrum,SAP,Cloud,Notion,Canva',
    contact_email: 'hello@yourdomain.com',
    contact_location: 'United Kingdom',
    contact_github: '#',
    contact_linkedin: '#',
    contact_twitter: '#',
    section_about_visible: 'true',
    section_skills_visible: 'true',
    section_projects_visible: 'true',
    section_contact_visible: 'true',
    site_name: 'Portfolio',
    footer_text: 'Crafted with care',
    footer_love: 'and a lot of tea',
  };

  /* ─── State ─── */
  let settings = loadSettings();
  let projects = loadProjects();
  let skills = loadSkills();
  let adminOpen = false;
  let adminAuthenticated = false;
  let adminActiveTab = 'projects';
  let mobileNavOpen = false;
  const DEFAULT_PWD_HASH = '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9';

  function getPasswordHash() {
    return localStorage.getItem('portfolio_pwd_hash') || DEFAULT_PWD_HASH;
  }
  function setPasswordHash(hex) {
    localStorage.setItem('portfolio_pwd_hash', hex);
  }

  /* ─── LocalStorage helpers ─── */
  function loadSettings() {
    try {
      const s = JSON.parse(localStorage.getItem('portfolio_settings'));
      return s ? { ...DEFAULT_SETTINGS, ...s } : { ...DEFAULT_SETTINGS };
    } catch { return { ...DEFAULT_SETTINGS }; }
  }
  function saveSettings(s) { localStorage.setItem('portfolio_settings', JSON.stringify(s)); }
  function loadProjects() {
    try { return JSON.parse(localStorage.getItem('portfolio_projects')) || []; }
    catch { return []; }
  }
  function saveProjects(p) { localStorage.setItem('portfolio_projects', JSON.stringify(p)); }
  function loadSkills() {
    try { return JSON.parse(localStorage.getItem('portfolio_skills')) || []; }
    catch { return []; }
  }
  function saveSkills(s) { localStorage.setItem('portfolio_skills', JSON.stringify(s)); }

  /* ─── Contact Messages ─── */
  function loadMessages() {
    try { return JSON.parse(localStorage.getItem('portfolio_messages')) || []; }
    catch { return []; }
  }
  function saveMessages(m) { localStorage.setItem('portfolio_messages', JSON.stringify(m)); }

  /* ─── Toast System ─── */
  function showToast(msg, isError) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast' + (isError ? ' toast-error' : '');
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = 'all 0.3s'; }, 2500);
    setTimeout(() => toast.remove(), 2800);
  }

  /* ─── Apply Settings to DOM ─── */
  function applySettings() {
    // Hero
    setText('heroStatus', settings.hero_status);
    // Name: split into animated letter spans
    applyHeroName(settings.hero_name);
    setText('heroLine1', settings.hero_heading_line1);
    setText('heroHighlight', settings.hero_heading_highlight);
    setText('heroSubtitle', settings.hero_subtitle);
    setText('heroDescription', settings.hero_description);

    // Hero tags
    const tagsEl = document.getElementById('heroTags');
    if (tagsEl) {
      const tags = (settings.hero_tags || '').split(',').filter(Boolean).map(t => t.trim());
      tagsEl.innerHTML = tags.map((tag, i) =>
        `<span class="tag-pill tag-pill-${i % 2 === 0 ? 'butter' : 'cornflower'} clay-sm">${escHtml(tag)}</span>`
      ).join('');
    }

    // About
    setText('aboutIntro', settings.about_intro);
    setText('aboutJourney1Title', settings.about_journey1_title);
    setText('aboutJourney1Sub', settings.about_journey1_subtitle);
    setText('aboutJourney1Desc', settings.about_journey1_desc);
    setText('aboutJourney2Title', settings.about_journey2_title);
    setText('aboutJourney2Sub', settings.about_journey2_subtitle);
    setText('aboutJourney2Desc', settings.about_journey2_desc);
    setText('aboutJourney3Title', settings.about_journey3_title);
    setText('aboutJourney3Sub', settings.about_journey3_subtitle);
    setText('aboutJourney3Desc', settings.about_journey3_desc);
    setText('aboutQuote', '"' + settings.about_quote + '"');

    // Skills
    setText('skillsHeading', settings.skills_heading);

    // Tools tags
    const toolsEl = document.getElementById('toolsTags');
    if (toolsEl) {
      const tools = (settings.skills_tools || '').split(',').filter(Boolean).map(t => t.trim());
      toolsEl.innerHTML = tools.map(t =>
        `<span class="tool-pill clay-sm">${escHtml(t)}</span>`
      ).join('');
    }

    // Contact
    setText('contactEmail', settings.contact_email);
    setText('contactLocation', settings.contact_location);
    const ghEl = document.getElementById('socialGithub');
    if (ghEl) ghEl.href = settings.contact_github || '#';
    const liEl = document.getElementById('socialLinkedin');
    if (liEl) liEl.href = settings.contact_linkedin || '#';
    const twEl = document.getElementById('socialTwitter');
    if (twEl) twEl.href = settings.contact_twitter || '#';
    const emEl = document.getElementById('socialEmail');
    if (emEl) emEl.href = `mailto:${settings.contact_email || 'hello@example.com'}`;

    // Footer
    document.getElementById('footerCopyright').textContent = `© ${new Date().getFullYear()} ${settings.site_name || 'Portfolio'}. ${settings.footer_text || 'Crafted with care.'}.`;
    setText('footerLove', settings.footer_love);

    // Section visibility
    toggleSection('about', settings.section_about_visible);
    toggleSection('skills', settings.section_skills_visible);
    toggleSection('projects', settings.section_projects_visible);
    toggleSection('contact', settings.section_contact_visible);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value || '';
  }

  function toggleSection(name, visible) {
    const section = document.getElementById(name);
    if (!section) return;
    // Also toggle wave dividers near sections
    const prev = section.previousElementSibling;
    const next = section.nextElementSibling;
    const show = visible === 'true';
    section.style.display = show ? '' : 'none';
    if (prev && prev.classList.contains('wave-divider')) prev.style.display = show ? '' : 'none';
    if (next && next.classList.contains('wave-divider')) next.style.display = show ? '' : 'none';
  }

  function escHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  /* ─── Hero Name: Simple & Reliable Display ─── */
  function applyHeroName(name) {
    const el = document.getElementById('heroName');
    if (!el) return;
    // Set text directly — no fragile per-letter spans
    el.textContent = name || 'Your Name';
  }

  /* ─── Name 3D Tilt ─── */
  function initName3DTilt() {
    const wrapper = document.getElementById('heroNameWrapper');
    const stage = document.getElementById('heroNameStage');
    if (!wrapper || !stage) return;

    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rotateY = ((e.clientX - cx) / (rect.width / 2)) * 8;
      const rotateX = -((e.clientY - cy) / (rect.height / 2)) * 8;
      wrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    stage.addEventListener('mouseleave', () => {
      wrapper.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  /* ─── Project Helper Functions ─── */
  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function getRootProjects() {
    return projects.filter(p => !p.parentId);
  }

  function getChildProjects(parentId) {
    return projects.filter(p => p.parentId === parentId);
  }

  function formatFileSize(bytes) {
    if (!bytes) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  function isImageType(type) {
    return type && type.startsWith('image/');
  }

  function isPdfType(type) {
    return type && type === 'application/pdf';
  }

  function getAllChildIds(parentId) {
    const ids = [parentId];
    const children = getChildProjects(parentId);
    children.forEach(child => {
      ids.push(...getAllChildIds(child.id));
    });
    return ids;
  }

  /* ─── Render Projects ─── */
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const filterContainer = document.getElementById('filterTags');
    if (!grid) return;
    const roots = getRootProjects();
    if (roots.length === 0) { grid.innerHTML = ''; grid.appendChild(createEmptyState()); filterContainer.style.display = 'none'; return; }
    const allTags = [...new Set(projects.flatMap(p => (p.tags||'').split(',').map(t=>t.trim()).filter(Boolean)))];
    if (allTags.length > 0) {
      filterContainer.style.display = 'flex';
      filterContainer.innerHTML = '<button class="filter-tag clay-sm active" data-filter="">All</button>' + allTags.map(t => '<button class="filter-tag clay-sm" data-filter="' + escHtml(t) + '">#' + escHtml(t) + '</button>').join('');
      filterContainer.querySelectorAll('.filter-tag').forEach(btn => { btn.addEventListener('click', () => { filterContainer.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active')); btn.classList.add('active'); renderProjectCards(btn.dataset.filter); }); });
    } else { filterContainer.style.display = 'none'; }
    renderProjectCards('');
  }

  function renderProjectCards(filterTag) {
    const grid = document.getElementById('projectsGrid');
    let roots = getRootProjects();
    if (filterTag) roots = roots.filter(p => (p.tags||'').split(',').map(t=>t.trim()).includes(filterTag));
    if (roots.length === 0) { grid.innerHTML = ''; grid.appendChild(createEmptyState()); return; }
    grid.innerHTML = roots.map(p => createProjectCard(p, true)).join('');
    bindProjectCardEvents(grid);
  }

  function bindProjectCardEvents(grid) {
    // Make entire card clickable to open detail view
    grid.querySelectorAll('.project-card[data-pid]').forEach(card => {
      card.addEventListener('click', (e) => {
        // Don't open detail if clicking on action buttons, file previews, links, or sub-project cards
        if (e.target.closest('.project-action-btn') || e.target.closest('.file-preview-btn') || e.target.closest('.project-link-pill') || e.target.closest('a') || e.target.closest('.sub-project-card')) return;
        openProjectDetail(card.dataset.pid);
      });
      // Add cursor style
      card.style.cursor = 'pointer';
    });
    // Make sub-project cards on the grid clickable to open their detail view
    grid.querySelectorAll('.sub-project-card[data-pid]').forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        openProjectDetail(card.dataset.pid);
      });
    });
    grid.querySelectorAll('.project-action-btn[data-id]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); const expand = document.getElementById('expand-' + btn.dataset.id); if (expand) { const isOpen = expand.classList.toggle('open'); btn.innerHTML = isOpen ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg> Less' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg> Details'; } });
    });
    grid.querySelectorAll('.file-preview-btn[data-idx]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); const p = projects.find(x => x.id === btn.dataset.pid); if (!p || !p.files) return; const f = p.files[parseInt(btn.dataset.idx)]; if (!f) return; if (f.type === 'application/pdf' && f.data) { const w = window.open('','_blank'); if (w) { w.document.write('<iframe src="' + f.data + '" style="width:100%;height:100vh;border:none;"></iframe>'); w.document.title = f.name; } } else if (f.data) { const a = document.createElement('a'); a.href = f.data; a.download = f.name; a.click(); } });
    });
  }

  /* ─── Project Detail View ─── */
  function openProjectDetail(projectId) {
    const p = projects.find(x => x.id === projectId);
    if (!p) return;

    const overlay = document.getElementById('projectDetailOverlay');
    const coverImg = document.getElementById('pdCoverImg');
    const coverPlaceholder = document.getElementById('pdCoverPlaceholder');
    const bodyEl = document.getElementById('projectDetailBody');
    const headerActions = document.getElementById('pdHeaderActions');

    // Set cover image using <img> for pixel-perfect sharpness
    if (p.coverImage) {
      coverImg.src = p.coverImage;
      coverImg.alt = escHtml(p.title);
      coverImg.style.display = 'block';
      coverPlaceholder.style.display = 'none';
    } else {
      coverImg.style.display = 'none';
      coverImg.src = '';
      coverPlaceholder.style.display = 'flex';
    }

    // Header actions (file count, link count badges)
    const fc = (p.files || []).length;
    const lc = (p.links || []).length;
    const children = getChildProjects(p.id);
    headerActions.innerHTML = '';
    if (fc > 0) headerActions.innerHTML += '<span class="pd-header-badge clay-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>' + fc + '</span>';
    if (lc > 0) headerActions.innerHTML += '<span class="pd-header-badge pd-header-badge-link clay-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>' + lc + '</span>';
    if (children.length > 0) headerActions.innerHTML += '<span class="pd-header-badge pd-header-badge-sub clay-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>' + children.length + '</span>';

    // Build detail body
    const dateStr = new Date(p.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const tags = (p.tags || '').split(',').map(t => t.trim()).filter(Boolean);

    let html = '';

    // Title card (claymorphism styled)
    html += '<div class="pd-title-card clay">';
    html += '<div class="pd-title-row">';
    html += '<h1 class="pd-title-text">' + escHtml(p.title) + '</h1>';
    if (p.featured) html += '<span class="pd-featured-badge clay-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Featured</span>';
    html += '</div>';
    if (tags.length > 0) html += '<div class="pd-tags-row">' + tags.map((t, i) => '<span class="pd-tag ' + (i % 2 === 0 ? 'pd-tag-butter' : 'pd-tag-cornflower') + ' clay-sm">' + escHtml(t) + '</span>').join('') + '</div>';
    html += '<div class="pd-date-row"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>' + dateStr + '</div>';
    html += '</div>';

    // Description section
    if (p.description) {
      html += '<div class="pd-desc-card clay">';
      html += '<div class="pd-section-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>Description</div>';
      html += '<p class="pd-desc-text">' + escHtml(p.description) + '</p>';
      html += '</div>';
    }

    // Links section
    if (p.links && p.links.length > 0) {
      html += '<div class="pd-section-block">';
      html += '<div class="pd-section-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>Links</div>';
      html += '<div class="pd-links-grid">';
      p.links.forEach(l => {
        html += '<a href="' + escHtml(l.url) + '" target="_blank" rel="noopener" class="pd-link-card clay-sm">';
        html += '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>';
        html += '<span class="pd-link-label">' + escHtml(l.label || l.url) + '</span>';
        html += '<svg class="pd-link-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M7 7h10v10"/></svg>';
        html += '</a>';
      });
      html += '</div>';
      html += '</div>';
    }

    // Files section
    if (p.files && p.files.length > 0) {
      html += '<div class="pd-section-block">';
      html += '<div class="pd-section-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>Files (' + p.files.length + ')</div>';
      html += '<div class="pd-files-list">';
      p.files.forEach((f, i) => {
        const ext = (f.name || '').split('.').pop().toUpperCase();
        const isPdf = f.type === 'application/pdf';
        const isImg = f.type && f.type.startsWith('image/');

        html += '<div class="pd-file-card clay">';
        html += '<div class="pd-file-left">';
        html += '<div class="pd-file-thumb">';
        if (isImg && f.data) {
          html += '<img src="' + f.data + '" alt="' + escHtml(f.name) + '">';
        } else {
          const isPpt = f.type && (f.type.includes('presentation') || ext === 'PPT' || ext === 'PPTX');
          const color = isPdf ? '--rust' : isPpt ? '--cornflower' : '--charcoal';
          html += '<span class="pd-file-ext-badge" style="color:var(' + color + ');">' + escHtml(ext) + '</span>';
        }
        html += '</div>';
        html += '<div class="pd-file-meta">';
        html += '<span class="pd-file-name">' + escHtml(f.name) + '</span>';
        if (f.description) html += '<span class="pd-file-desc">' + escHtml(f.description) + '</span>';
        if (f.size) html += '<span class="pd-file-size">' + formatFileSize(f.size) + '</span>';
        html += '</div>';
        html += '</div>';
        html += '<div class="pd-file-btns">';
        if (isPdf && f.data) {
          html += '<button class="pd-file-btn clay-sm pd-file-preview" data-pid="' + p.id + '" data-idx="' + i + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>Preview</button>';
        }
        html += '<button class="pd-file-btn clay-sm pd-file-download" data-pid="' + p.id + '" data-idx="' + i + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>Download</button>';
        html += '</div>';
        html += '</div>';
      });
      html += '</div>';
      html += '</div>';
    }

    // Sub-projects section
    if (children.length > 0) {
      html += '<div class="pd-section-block">';
      html += '<div class="pd-section-label"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>Sub-Projects (' + children.length + ')</div>';
      html += '<div class="pd-children-grid">';
      children.forEach(c => {
        const cDateStr = new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const cTags = (c.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 2);
        html += '<div class="pd-child-card clay" data-child-id="' + c.id + '">';
        if (c.coverImage) {
          html += '<div class="pd-child-cover"><img src="' + c.coverImage + '" alt="' + escHtml(c.title) + '"></div>';
        } else {
          html += '<div class="pd-child-cover pd-child-cover-empty"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg></div>';
        }
        html += '<div class="pd-child-body">';
        html += '<span class="pd-child-date">' + cDateStr + '</span>';
        html += '<h3 class="pd-child-title">' + escHtml(c.title) + '</h3>';
        html += '<p class="pd-child-desc">' + escHtml(c.description) + '</p>';
        if (cTags.length > 0) html += '<div class="pd-child-tags">' + cTags.map((t, ti) => '<span class="pd-tag ' + (ti % 2 === 0 ? 'pd-tag-butter' : 'pd-tag-cornflower') + ' clay-sm">' + escHtml(t) + '</span>').join('') + '</div>';
        html += '</div>';
        html += '</div>';
      });
      html += '</div>';
      html += '</div>';
    }

    bodyEl.innerHTML = html;

    // Show overlay
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Scroll body to top
    document.getElementById('projectDetailPanel').scrollTop = 0;

    // Bind detail view events
    bindDetailEvents(p);
  }

  function closeProjectDetail() {
    const overlay = document.getElementById('projectDetailOverlay');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function bindDetailEvents(p) {
    // Back button
    document.getElementById('projectDetailBack')?.addEventListener('click', closeProjectDetail);

    // Overlay backdrop click to close
    document.getElementById('projectDetailPanel')?.addEventListener('click', (e) => {
      if (e.target === document.getElementById('projectDetailPanel')) closeProjectDetail();
    });

    // File preview/download buttons
    document.querySelectorAll('.pd-file-preview[data-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = p.files[parseInt(btn.dataset.idx)];
        if (!f || !f.data) return;
        if (f.type === 'application/pdf') {
          const w = window.open('', '_blank');
          if (w) {
            w.document.write('<!DOCTYPE html><html><head><title>' + escHtml(f.name) + '</title><style>body{margin:0;}</style></head><body><iframe src="' + f.data + '" style="width:100%;height:100vh;border:none;"></iframe></body></html>');
            w.document.close();
          }
        }
      });
    });

    document.querySelectorAll('.pd-file-download[data-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = p.files[parseInt(btn.dataset.idx)];
        if (!f || !f.data) return;
        const a = document.createElement('a');
        a.href = f.data;
        a.download = f.name;
        a.click();
      });
    });

    // Sub-project cards - clickable to open their own detail view
    document.querySelectorAll('.pd-child-card[data-child-id]').forEach(card => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => openProjectDetail(card.dataset.childId));
    });
  }

  function initProjectDetail() {
    // Escape key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.getElementById('projectDetailOverlay').classList.contains('open')) {
        closeProjectDetail();
      }
    });
  }

  /* ─── Compact Sub-Project Card for Main Grid ─── */
  function createSubProjectCard(c) {
    const cDateStr = new Date(c.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric'});
    const cTags = (c.tags||'').split(',').map(t=>t.trim()).filter(Boolean).slice(0,2);
    const cFiles = (c.files||[]).length;
    const cLinks = (c.links||[]).length;
    const coverThumb = c.coverImage
      ? '<img src="' + c.coverImage + '" alt="' + escHtml(c.title) + '">'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>';
    const metaBadges = [];
    if (cFiles > 0) metaBadges.push('<span class="sub-meta"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/></svg>' + cFiles + '</span>');
    if (cLinks > 0) metaBadges.push('<span class="sub-meta"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>' + cLinks + '</span>');
    return '<div class="sub-project-card clay-sm" data-pid="' + c.id + '">' +
      '<div class="sub-project-thumb">' + coverThumb + '</div>' +
      '<div class="sub-project-info">' +
        '<div class="sub-project-top">' +
          '<h4 class="sub-project-title">' + escHtml(c.title) + '</h4>' +
          '<span class="sub-project-date">' + cDateStr + '</span>' +
        '</div>' +
        (c.description ? '<p class="sub-project-desc">' + escHtml(c.description) + '</p>' : '') +
        '<div class="sub-project-bottom">' +
          (cTags.length > 0 ? '<div class="sub-project-tags">' + cTags.map((t,ti) => '<span class="sub-tag ' + (ti%2===0?'sub-tag-butter':'sub-tag-cornflower') + '">' + escHtml(t) + '</span>').join('') + '</div>' : '') +
          (metaBadges.length > 0 ? '<div class="sub-project-meta">' + metaBadges.join('') + '</div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="sub-project-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg></div>' +
    '</div>';
  }

  function createEmptyState() {
    const div = document.createElement('div');
    div.className = 'projects-empty clay'; div.style.gridColumn = '1 / -1';
    div.innerHTML = '<div class="projects-empty-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2"/></svg></div><h3>No projects yet</h3><p>Projects will appear here once added</p>';
    return div;
  }

  function createProjectCard(p, isRoot) {
    const dateStr = new Date(p.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
    const tags = (p.tags||'').split(',').map(t=>t.trim()).filter(Boolean).slice(0,3);
    const featuredBadge = p.featured ? '<div class="project-card-featured"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Featured</div>' : '';
    const children = getChildProjects(p.id);
    const coverHtml = p.coverImage ? '<div class="project-card-cover"><img src="' + p.coverImage + '" alt="' + escHtml(p.title) + '"></div>' : '<div class="project-card-image"><div class="file-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg></div><span class="file-label">PROJECT</span></div>';
    const linksHtml = (p.links && p.links.length > 0) ? '<div class="project-card-links">' + p.links.map(l => '<a href="' + escHtml(l.url) + '" target="_blank" rel="noopener" class="project-link-pill clay-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>' + escHtml(l.label || l.url) + '</a>').join('') + '</div>' : '';
    const childrenHtml = children.length > 0 ? '<div class="project-card-subprojects"><div class="project-card-sub-header"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2"/></svg><span>' + children.length + ' Sub-Project' + (children.length>1?'s':'') + '</span></div><div class="project-card-sub-grid">' + children.map(c => createSubProjectCard(c)).join('') + '</div></div>' : '';
    const filesHtml = (p.files && p.files.length > 0) ? '<div class="project-card-files">' + p.files.map((f, i) => {
      const ext = (f.name || '').split('.').pop().toUpperCase();
      const isPdf = f.type === 'application/pdf';
      const isImg = f.type && f.type.startsWith('image/');
      const icon = isPdf ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>Preview' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>Download';
      return '<div class="project-file-item clay-sm"><div class="project-file-icon">' + (isImg && f.data ? '<img src="' + f.data + '" alt="' + escHtml(f.name) + '">' : '<span class="project-file-ext">' + escHtml(ext) + '</span>') + '</div><div class="project-file-info"><span class="project-file-name">' + escHtml(f.name) + '</span>' + (f.description ? '<span class="project-file-desc">' + escHtml(f.description) + '</span>' : '') + '</div><button class="file-preview-btn clay-sm" data-pid="' + p.id + '" data-idx="' + i + '">' + icon + '</button></div>';
    }).join('') + '</div>' : '';
    const expandContent = filesHtml + linksHtml + '<p class="project-expand-label">Full Description</p><p class="project-expand-text">' + escHtml(p.description) + '</p>';
    const fc = (p.files||[]).length; const lc = (p.links||[]).length;
    const dl = (fc||lc) ? ' (' + fc + ' file' + (fc!==1?'s':'') + ', ' + lc + ' link' + (lc!==1?'s':'') + ')' : '';
    return '<div class="project-card clay' + (!isRoot?' project-card-child':'') + '" data-pid="' + p.id + '">' + featuredBadge + coverHtml + '<div class="project-card-body"><div class="project-card-date"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>' + dateStr + '</div><h3 class="project-card-title">' + escHtml(p.title) + '</h3><p class="project-card-desc">' + escHtml(p.description) + '</p>' + (tags.length>0?'<div class="project-card-tags">' + tags.map(t=>'<span class="project-tag">' + escHtml(t) + '</span>').join('') + '</div>':'') + '<div class="project-card-actions"><button class="project-action-btn clay-sm" data-id="' + p.id + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>Details' + dl + '</button></div></div>' + childrenHtml + '<div class="project-expand" id="expand-' + p.id + '"><div class="project-expand-inner">' + expandContent + '</div></div></div>';
  }


  /* ─── Contact Form ─── */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const btn = document.getElementById('sendBtn');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name')?.trim();
      const email = formData.get('email')?.trim();
      const subject = formData.get('subject')?.trim();
      const message = formData.get('message')?.trim();
      if (!name || !email || !subject || !message) {
        showToast('Please fill in all fields', true);
        return;
      }
      // Save message
      const messages = loadMessages();
      messages.unshift({
        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        name,
        email,
        subject,
        message,
        read: false,
        createdAt: new Date().toISOString()
      });
      saveMessages(messages);
      btn.disabled = true;
      btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Sent!';
      showToast('Message sent! Thanks for reaching out.');
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7z"/></svg> Send Message';
        form.reset();
      }, 3000);
    });
  }

  /* ─── Navigation Scroll Spy ─── */
  function initScrollSpy() {
    const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
    const desktopItems = document.querySelectorAll('#navDesktop .nav-item');
    const mobileItems = document.querySelectorAll('#mobileDropdown .dropdown-item');
    const mobileLabel = document.getElementById('mobileToggleLabel');

    function updateActive() {
      const offset = window.scrollY + 200;
      let active = 'hero';
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= offset) {
          active = sections[i];
          break;
        }
      }

      desktopItems.forEach(item => {
        item.classList.toggle('active', item.dataset.target === active);
      });
      mobileItems.forEach(item => {
        item.classList.toggle('active', item.dataset.target === active);
      });

      const label = sections.indexOf(active);
      const labels = ['Home', 'About', 'Skills', 'Projects', 'Contact'];
      if (mobileLabel) mobileLabel.textContent = labels[label] || 'Menu';
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();

    // Smooth scroll for nav items
    document.querySelectorAll('[data-target]').forEach(item => {
      item.addEventListener('click', () => {
        document.getElementById(item.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
        closeMobileNav();
      });
    });
  }

  /* ─── Mobile Nav Toggle ─── */
  function initMobileNav() {
    const toggle = document.getElementById('mobileToggle');
    const dropdown = document.getElementById('mobileDropdown');
    const icon = document.getElementById('mobileToggleIcon');

    toggle?.addEventListener('click', () => {
      mobileNavOpen = !mobileNavOpen;
      dropdown?.classList.toggle('open', mobileNavOpen);
      if (icon) {
        icon.innerHTML = mobileNavOpen
          ? '<path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>'
          : '<path d="M3 12h18M3 6h18M3 18h18" stroke-linecap="round"/>';
      }
    });

    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 640) closeMobileNav();
    });
  }

  function closeMobileNav() {
    mobileNavOpen = false;
    document.getElementById('mobileDropdown')?.classList.remove('open');
    const icon = document.getElementById('mobileToggleIcon');
    if (icon) icon.innerHTML = '<path d="M3 12h18M3 6h18M3 18h18" stroke-linecap="round"/>';
  }

  /* ─── Scroll Reveal (IntersectionObserver) ─── */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement?.children || [];
          const delay = Array.from(siblings).indexOf(entry.target) * 80;
          setTimeout(() => entry.target.classList.add('visible'), Math.min(delay, 500));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '-40px' });
    reveals.forEach(el => observer.observe(el));
  }

  /* ─── Skill Bars Animation ─── */
  function initSkillBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const level = bar.dataset.level || 0;
          // Add stagger delay
          setTimeout(() => {
            bar.style.width = level + '%';
          }, 400 + Math.random() * 300);
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.1, rootMargin: '-60px' });

    bars.forEach(bar => observer.observe(bar));
  }

  /* ─── 3D Avatar Tilt ─── */
  function initAvatar3D() {
    const avatar = document.getElementById('avatar3d');
    if (!avatar) return;

    avatar.addEventListener('mousemove', (e) => {
      const rect = avatar.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rotateY = ((e.clientX - cx) / (rect.width / 2)) * 14;
      const rotateX = -((e.clientY - cy) / (rect.height / 2)) * 14;
      avatar.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    avatar.addEventListener('mouseleave', () => {
      avatar.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });

    avatar.addEventListener('mousedown', () => {
      avatar.style.transition = 'transform 0.1s';
      avatar.style.transform += ' scaleX(1.08) scaleY(0.94)';
    });

    avatar.addEventListener('mouseup', () => {
      avatar.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      avatar.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  }

  /* ═══════════════════════════════════════════════════════════
     ADMIN PANEL
     ═══════════════════════════════════════════════════════════ */

  function initAdminPanel() {
    const trigger = document.getElementById('adminTrigger');
    const overlay = document.getElementById('adminOverlay');
    const closeBtn = document.getElementById('adminClose');
    const logoutBtn = document.getElementById('adminLogoutBtn');
    const refreshBtn = document.getElementById('adminRefresh');

    trigger?.addEventListener('click', openAdmin);
    closeBtn?.addEventListener('click', closeAdmin);
    logoutBtn?.addEventListener('click', adminLogout);
    refreshBtn?.addEventListener('click', () => window.location.reload());

    overlay?.addEventListener('click', (e) => {
      if (e.target === overlay) closeAdmin();
    });

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        if (adminOpen) closeAdmin();
        else openAdmin();
      }
      if (e.key === 'Escape' && adminOpen) closeAdmin();
    });

    // Sidebar tabs
    document.querySelectorAll('#adminSidebar .admin-sidebar-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        adminActiveTab = tab.dataset.tab;
        document.querySelectorAll('#adminSidebar .admin-sidebar-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderAdminTab();
      });
    });
  }

  function openAdmin() {
    adminOpen = true;
    adminAuthenticated = false;
    document.getElementById('adminOverlay').classList.add('open');
    renderAdminLogin();
  }

  function closeAdmin() {
    adminOpen = false;
    document.getElementById('adminOverlay').classList.remove('open');
  }

  function adminLogout() {
    adminAuthenticated = false;
    showToast('Logged out');
    closeAdmin();
  }

  /* ─── Admin Login Screen ─── */
  function renderAdminLogin() {
    const main = document.getElementById('adminMain');
    // Hide dashboard header and sidebar when not authenticated
    document.getElementById('adminHeader').style.display = 'none';
    document.getElementById('adminSidebar').style.display = 'none';
    main.innerHTML = `
      <div class="admin-login">
        <div class="admin-login-box">
          <div class="admin-login-icon clay">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h2 class="admin-login-title">Admin Access</h2>
          <p class="admin-login-desc">Enter your password to manage the site</p>
          <form class="admin-login-form" id="adminLoginForm">
            <div class="admin-password-wrapper">
              <input type="password" class="form-input clay-inset" id="adminPassword" placeholder="Password" autofocus>
              <button type="button" class="admin-password-toggle" id="adminPwdToggle">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <p class="admin-login-error" id="adminLoginError" style="display:none;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
              <span></span>
            </p>
            <button type="submit" class="admin-login-btn clay-btn" id="adminLoginBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Sign In
            </button>
          </form>

        </div>
      </div>`;

    // Login form handler
    const form = document.getElementById('adminLoginForm');
    const pwdInput = document.getElementById('adminPassword');
    const errorEl = document.getElementById('adminLoginError');
    let showPwd = false;

    document.getElementById('adminPwdToggle')?.addEventListener('click', () => {
      showPwd = !showPwd;
      pwdInput.type = showPwd ? 'text' : 'password';
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const password = pwdInput.value;
      if (!password.trim()) return;

      const btn = document.getElementById('adminLoginBtn');
      btn.disabled = true;
      btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="admin-loader"><circle cx="12" cy="12" r="10"/></svg>';

      // SHA-256 hash verification (password never stored in plaintext)
      const currentHash = getPasswordHash();
      const encoder = new TextEncoder();
      crypto.subtle.digest('SHA-256', encoder.encode(password)).then(hashBuf => {
        const hashArr = Array.from(new Uint8Array(hashBuf));
        const hashHex = hashArr.map(b => b.toString(16).padStart(2, '0')).join('');
        if (hashHex === currentHash) {
          adminAuthenticated = true;
          showToast('Welcome back!');
          renderAdminTab();
        } else {
          errorEl.style.display = 'flex';
          errorEl.querySelector('span').textContent = 'Invalid password';
          btn.disabled = false;
          btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Sign In';
        }
      });
    });
  }

  /* ─── Admin Tab Router ─── */
  function renderAdminTab() {
    // Show dashboard header and sidebar after login
    document.getElementById('adminHeader').style.display = '';
    document.getElementById('adminSidebar').style.display = '';
    switch (adminActiveTab) {
      case 'projects': renderAdminProjects(); break;
      case 'skills': renderAdminSkills(); break;
      case 'content': renderAdminContent(); break;
      case 'password': renderAdminPassword(); break;
      case 'messages': renderAdminMessages(); break;
    }
  }


  /* ─── Admin Projects Tab ─── */
  function renderAdminProjects() {
    const main = document.getElementById('adminMain');
    const rootCount = getRootProjects().length;
    main.innerHTML = `
      <div class="admin-tab-header">
        <div>
          <h3 class="admin-tab-title">Projects (${projects.length})</h3>
          <p class="admin-tab-desc">Add, edit, reorder, and manage projects</p>
        </div>
        <button class="admin-add-btn clay-btn" id="adminAddProject">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          Add Project
        </button>
      </div>
      <div class="admin-add-form" id="adminProjectAddForm">
        <div class="admin-add-form-inner">
          <div class="admin-add-header">
            <h4 class="admin-add-title">New Project</h4>
            <button class="admin-add-close" id="adminProjectAddClose">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <form id="adminProjectForm">
            <input class="form-input clay-inset" name="title" placeholder="Project Title" required>
            <textarea class="form-textarea clay-inset" name="description" rows="3" placeholder="Description..." required></textarea>
            <div class="admin-grid-2">
              <input class="form-input clay-inset" name="tags" placeholder="Tags (comma-separated)">
              <select class="form-input clay-inset" name="parentId" id="addParentSelect" style="appearance:auto;">
                <option value="">Top-level project</option>
                ${getRootProjects().map(p => '<option value="' + p.id + '">' + escHtml(p.title) + '</option>').join('')}
              </select>
            </div>
            <div class="admin-cover-upload">
              <div class="admin-cover-preview" id="addCoverPreview">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
              </div>
              <div>
                <label class="admin-file-upload-label" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;font-size:12px;font-weight:600;color:#4A69B3;background:#EDF1FA;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                  Upload Cover Image
                  <input type="file" name="cover" accept="image/*" style="display:none;" id="addCoverInput">
                </label>
                <p style="font-size:11px;color:#8E96B3;margin-top:4px;">Recommended: 800x400px</p>
              </div>
            </div>
            <div class="admin-files-section">
              <label class="admin-setting-label">Files (optional)</label>
              <div id="addFilesList"></div>
              <label class="admin-file-upload-label" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;font-size:12px;font-weight:600;color:#BA3801;background:#FFF0E6;margin-top:8px;">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                Add File
                <input type="file" multiple style="display:none;" id="addFilesInput">
              </label>
            </div>
            <div class="admin-links-section">
              <label class="admin-setting-label">Links</label>
              <div id="addLinksList"></div>
              <button type="button" class="clay-sm" id="addLinkBtn" style="display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:600;color:#4A69B3;background:#EDF1FA;margin-top:8px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                Add Link
              </button>
            </div>
            <div class="admin-form-btns">
              <button type="button" class="form-btn form-btn-cancel clay-sm" id="adminProjectCancel">Cancel</button>
              <button type="submit" class="form-btn form-btn-submit clay-btn">Add</button>
            </div>
          </form>
        </div>
      </div>
      <div class="admin-list" id="adminProjectList"></div>`;

    // Toggle add form
    const addForm = document.getElementById('adminProjectAddForm');
    document.getElementById('adminAddProject')?.addEventListener('click', () => addForm.classList.add('open'));
    document.getElementById('adminProjectAddClose')?.addEventListener('click', () => addForm.classList.remove('open'));
    document.getElementById('adminProjectCancel')?.addEventListener('click', () => addForm.classList.remove('open'));

    // Cover image preview
    document.getElementById('addCoverInput')?.addEventListener('change', async function() {
      if (this.files[0]) {
        const b64 = await fileToBase64(this.files[0]);
        document.getElementById('addCoverPreview').innerHTML = '<img src="' + b64 + '">';
        this.dataset.base64 = b64;
      }
    });

    // File uploads with description
    const addFilesInput = document.getElementById('addFilesInput');
    let pendingFiles = [];
    addFilesInput?.addEventListener('change', async function() {
      for (const file of this.files) {
        const b64 = await fileToBase64(file);
        pendingFiles.push({ name: file.name, type: file.type, size: file.size, data: b64, description: '' });
      }
      renderAddFiles();
    });
    function renderAddFiles() {
      const list = document.getElementById('addFilesList');
      if (!list) return;
      list.innerHTML = pendingFiles.map((f, i) =>
        '<div class="admin-file-row"><span class="admin-file-row-name">' + escHtml(f.name) + '</span><div class="admin-file-row-desc"><input class="form-input clay-inset" placeholder="Description" value="' + escHtml(f.description) + '" data-fidx="' + i + '"></div><button type="button" class="admin-file-row-remove" data-fidx="' + i + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>'
      ).join('');
      list.querySelectorAll('[data-fidx]').forEach(el => {
        if (el.classList.contains('admin-file-row-remove')) {
          el.addEventListener('click', () => { pendingFiles.splice(parseInt(el.dataset.fidx), 1); renderAddFiles(); });
        } else {
          el.addEventListener('input', () => { pendingFiles[parseInt(el.dataset.fidx)].description = el.value; });
        }
      });
    }

    // Link management
    let pendingLinks = [];
    document.getElementById('addLinkBtn')?.addEventListener('click', () => { pendingLinks.push({label:'',url:''}); renderAddLinks(); });
    function renderAddLinks() {
      const list = document.getElementById('addLinksList');
      if (!list) return;
      list.innerHTML = pendingLinks.map((l, i) =>
        '<div class="admin-link-row"><input class="form-input clay-inset" placeholder="Label" value="' + escHtml(l.label) + '" data-lidx="' + i + '" data-lfield="label"><input class="form-input clay-inset" placeholder="https://..." value="' + escHtml(l.url) + '" data-lidx="' + i + '" data-lfield="url"><button type="button" class="admin-file-row-remove" data-lidx="' + i + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>'
      ).join('');
      list.querySelectorAll('[data-lidx]').forEach(el => {
        const idx = parseInt(el.dataset.lidx);
        if (el.classList.contains('admin-file-row-remove')) { el.addEventListener('click', () => { pendingLinks.splice(idx, 1); renderAddLinks(); }); }
        else { el.addEventListener('input', () => { pendingLinks[idx][el.dataset.lfield] = el.value; }); }
      });
    }

    // Submit
    document.getElementById('adminProjectForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const coverInput = document.getElementById('addCoverInput');
      const project = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        title: fd.get('title'), description: fd.get('description'),
        tags: fd.get('tags') || '', parentId: fd.get('parentId') || null,
        coverImage: coverInput.dataset.base64 || null,
        files: pendingFiles.filter(f => f.data), links: pendingLinks.filter(l => l.url),
        featured: false, createdAt: new Date().toISOString(),
      };
      projects.push(project);
      saveProjects(projects);
      renderAdminProjectList();
      addForm.classList.remove('open');
      pendingFiles = []; pendingLinks = [];
      e.target.reset();
      document.getElementById('addCoverPreview').innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
      document.getElementById('addFilesList').innerHTML = '';
      document.getElementById('addLinksList').innerHTML = '';
      showToast('Project added!');
    });

    renderAdminProjectList();
  }

  function renderAdminProjectList() {
    const list = document.getElementById('adminProjectList');
    if (!list) return;
    const roots = getRootProjects();
    if (roots.length === 0) {
      list.innerHTML = '<div class="admin-list-empty"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2"/></svg><p>No projects yet. Add your first one above!</p></div>';
      return;
    }
    let html = '';
    roots.forEach((p, idx) => {
      const children = getChildProjects(p.id);
      const fc = (p.files||[]).length; const lc = (p.links||[]).length;
      const meta = [fc ? fc + ' file' + (fc>1?'s':'') : '', lc ? lc + ' link' + (lc>1?'s':'') : ''].filter(Boolean).join(', ');
      html += '<div class="admin-list-item clay" data-pid="' + p.id + '"><div class="admin-list-item-inner"><div class="admin-reorder-btns"><button class="admin-reorder-btn" data-action="up" data-id="' + p.id + '"' + (idx===0?' disabled':'') + '><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 15-6-6-6 6"/></svg></button><button class="admin-reorder-btn" data-action="down" data-id="' + p.id + '"' + (idx===roots.length-1?' disabled':'') + '><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></button></div><div class="admin-item-icon">' + (p.coverImage ? '<img src="' + p.coverImage + '" style="width:36px;height:36px;border-radius:8px;object-fit:cover;">' : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="color:#4A69B3;"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>') + '</div><div class="admin-item-content"><div class="admin-item-title-row"><span class="admin-item-title">' + escHtml(p.title) + '</span>' + (p.featured ? '<span class="admin-item-featured"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> Featured</span>' : '') + '</div><p class="admin-item-meta">' + escHtml(p.description) + (meta ? ' &middot; ' + meta : '') + (children.length > 0 ? ' &middot; ' + children.length + ' sub' : '') + '</p><div class="admin-item-tags-row"><span style="display:flex;align-items:center;gap:4px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>' + new Date(p.createdAt).toLocaleDateString() + '</span>' + (p.tags||'').split(',').filter(Boolean).map(t => '<span class="admin-item-tag">' + escHtml(t.trim()) + '</span>').join('') + '</div></div><div class="admin-item-actions"><button class="admin-item-action" data-action="star" data-id="' + p.id + '" title="Toggle featured"><svg width="16" height="16" viewBox="0 0 24 24" fill="' + (p.featured?'#BA3801':'none') + '" stroke="' + (p.featured?'#BA3801':'#C8CCD8') + '" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></button><button class="admin-item-action" data-action="edit" data-id="' + p.id + '" title="Edit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button><button class="admin-item-action" data-action="delete" data-id="' + p.id + '" title="Delete"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BA3801" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button></div></div></div>';
      // Show sub-projects indented
      children.forEach((c, ci) => {
        const cfc = (c.files||[]).length; const clc = (c.links||[]).length;
        const cmeta = [cfc ? cfc + ' file' + (cfc>1?'s':'') : '', clc ? clc + ' link' + (clc>1?'s':'') : ''].filter(Boolean).join(', ');
        html += '<div class="admin-list-item clay" data-pid="' + c.id + '" style="margin-left:40px;border-left:3px solid #EDF1FA;"><div class="admin-list-item-inner"><div class="admin-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg></div><div class="admin-item-content"><div class="admin-item-title-row"><span class="admin-item-title" style="font-size:13px;">↳ ' + escHtml(c.title) + '</span></div><p class="admin-item-meta" style="font-size:11px;">' + escHtml(c.description) + (cmeta ? ' &middot; ' + cmeta : '') + '</p></div><div class="admin-item-actions"><button class="admin-item-action" data-action="edit" data-id="' + c.id + '" title="Edit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button><button class="admin-item-action" data-action="delete" data-id="' + c.id + '" title="Delete"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BA3801" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg></button></div></div></div>';
      });
    });
    list.innerHTML = html;
    list.querySelectorAll('.admin-item-action').forEach(btn => { btn.addEventListener('click', () => { const a = btn.dataset.action; const id = btn.dataset.id; if (a==='star') toggleFeatured(id); else if (a==='edit') startEditProject(id); else if (a==='delete') deleteProject(id); }); });
    list.querySelectorAll('.admin-reorder-btn').forEach(btn => { btn.addEventListener('click', () => { reorderProject(btn.dataset.id, btn.dataset.action); }); });
  }

  function toggleFeatured(id) { const p = projects.find(p => p.id === id); if (p) { p.featured = !p.featured; saveProjects(projects); renderAdminProjectList(); renderProjects(); } }

  function deleteProject(id) {
    if (!confirm('Delete this project and all its sub-projects?')) return;
    function collectChildren(pid) { const kids = projects.filter(p => p.parentId === pid).map(p => p.id); return kids.concat(kids.flatMap(collectChildren)); }
    const ids = new Set([id, ...collectChildren(id)]);
    projects = projects.filter(p => !ids.has(p.id));
    saveProjects(projects); renderAdminProjectList(); renderProjects(); showToast('Project deleted');
  }

  function reorderProject(id, dir) {
    const roots = getRootProjects();
    const idx = roots.findIndex(p => p.id === id);
    if (idx < 0) return;
    if (dir === 'up' && idx === 0) return;
    if (dir === 'down' && idx === roots.length - 1) return;
    const rootIds = roots.map(r => r.id);
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    [rootIds[idx], rootIds[swapIdx]] = [rootIds[swapIdx], rootIds[idx]];
    projects.sort((a, b) => { const ai = rootIds.indexOf(a.id); const bi = rootIds.indexOf(b.id); if (a.parentId === b.parentId) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi); return (a.parentId||'').localeCompare(b.parentId||''); });
    saveProjects(projects); renderAdminProjectList();
  }

  function startEditProject(id) {
    const p = projects.find(x => x.id === id);
    if (!p) return;
    const roots = getRootProjects().filter(r => r.id !== id);

    // Create modal overlay for project editing
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay admin-edit-modal-overlay';
    overlay.id = 'adminEditModal';

    const children = getChildProjects(p.id);
    const fc = (p.files||[]).length;
    const lc = (p.links||[]).length;

    overlay.innerHTML = `
      <div class="modal-content admin-edit-modal-content">
        <div class="modal-header">
          <div>
            <span class="modal-badge">Edit</span>
            <h3 class="modal-title">${escHtml(p.title)}</h3>
            <p class="modal-desc">${fc} file${fc!==1?'s':''}, ${lc} link${lc!==1?'s':''}, ${children.length} sub-project${children.length!==1?'s':''}</p>
          </div>
          <button class="modal-close" id="editModalClose">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="admin-edit-modal-body" id="adminEditBody">
          <div class="admin-edit-form">
            <!-- Title & Description -->
            <div class="admin-edit-section">
              <label class="admin-setting-label">Project Title</label>
              <input class="form-input clay-inset" id="editTitle" value="${escHtml(p.title)}">
            </div>
            <div class="admin-edit-section">
              <label class="admin-setting-label">Description</label>
              <textarea class="form-textarea clay-inset" id="editDesc" rows="3">${escHtml(p.description)}</textarea>
            </div>

            <!-- Tags & Parent -->
            <div class="admin-grid-2">
              <div class="admin-edit-section">
                <label class="admin-setting-label">Tags (comma-separated)</label>
                <input class="form-input clay-inset" id="editTags" value="${escHtml(p.tags||'')}" placeholder="Web, React, API...">
              </div>
              <div class="admin-edit-section">
                <label class="admin-setting-label">Parent Project</label>
                <select class="form-input clay-inset" id="editParent" style="appearance:auto;">
                  <option value="">Top-level project</option>
                  ${roots.map(r => '<option value="'+r.id+'"'+(p.parentId===r.id?' selected':'')+'>'+escHtml(r.title)+'</option>').join('')}
                </select>
              </div>
            </div>

            <!-- Cover Image -->
            <div class="admin-edit-section">
              <label class="admin-setting-label">Cover Image</label>
              <div class="admin-cover-upload">
                <div class="admin-cover-preview admin-cover-preview-lg" id="editCoverPreview">
                  ${p.coverImage ? '<img src="'+p.coverImage+'">' : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>'}
                </div>
                <div>
                  <label class="admin-file-upload-label" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;font-size:12px;font-weight:600;color:#4A69B3;background:#EDF1FA;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                    Upload Cover
                    <input type="file" accept="image/*" style="display:none;" id="editCoverInput">
                  </label>
                  <button type="button" class="admin-cover-remove-btn" id="editCoverRemove" style="display:${p.coverImage?'inline-flex':'none'};align-items:center;gap:4px;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:600;color:#BA3801;background:#FFF0E6;margin-left:6px;">
                    Remove
                  </button>
                  <p style="font-size:11px;color:var(--muted-text);margin-top:4px;">Recommended: 800x400px</p>
                </div>
              </div>
            </div>

            <!-- Featured toggle -->
            <div class="admin-edit-section admin-edit-row">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                <input type="checkbox" id="editFeatured" ${p.featured?'checked':''}>
                <span class="admin-setting-label" style="margin:0;">Featured Project</span>
              </label>
            </div>

            <!-- Files -->
            <div class="admin-edit-section admin-edit-section-bordered">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                <label class="admin-setting-label" style="margin:0;">Files (${fc})</label>
                <label class="admin-file-upload-label" style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:8px;font-size:11px;font-weight:600;color:#BA3801;background:#FFF0E6;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                  Add File
                  <input type="file" multiple style="display:none;" id="editFilesInput">
                </label>
              </div>
              <div id="editFilesList"></div>
            </div>

            <!-- Links -->
            <div class="admin-edit-section admin-edit-section-bordered">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                <label class="admin-setting-label" style="margin:0;">Links (${lc})</label>
                <button type="button" id="editLinkBtn" style="display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:8px;font-size:11px;font-weight:600;color:#4A69B3;background:#EDF1FA;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                  Add Link
                </button>
              </div>
              <div id="editLinksList"></div>
            </div>

            <!-- Sub-projects (interactive) -->
            <div class="admin-edit-section admin-edit-section-bordered">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                <label class="admin-setting-label" style="margin:0;">Sub-Projects (<span id="editSubCount">${children.length}</span>)</label>
                <button type="button" id="editAddSubBtn" style="display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:8px;font-size:11px;font-weight:600;color:#BA3801;background:#FFF0E6;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
                  Add Sub-Project
                </button>
              </div>
              <div id="editSubAddForm" style="display:none;">
                <div class="admin-sub-add-inner clay-sm">
                  <input class="form-input clay-inset" id="editSubTitle" placeholder="Sub-project title" style="margin-bottom:8px;">
                  <textarea class="form-textarea clay-inset" id="editSubDesc" rows="2" placeholder="Short description..." style="margin-bottom:8px;"></textarea>
                  <div class="admin-grid-2" style="margin-bottom:8px;">
                    <input class="form-input clay-inset" id="editSubTags" placeholder="Tags (comma-sep)">
                    <div class="admin-sub-cover-row">
                      <label class="admin-file-upload-label" style="cursor:pointer;display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:600;color:#4A69B3;background:#EDF1FA;">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                        Cover
                        <input type="file" accept="image/*" style="display:none;" id="editSubCoverInput">
                      </label>
                      <span id="editSubCoverStatus" style="font-size:10px;color:var(--muted-text);"></span>
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button type="button" id="editSubCancelBtn" class="form-btn form-btn-cancel clay-sm" style="flex:1;padding:8px;">Cancel</button>
                    <button type="button" id="editSubSaveBtn" class="form-btn form-btn-submit clay-btn" style="flex:1;padding:8px;">Create Sub-Project</button>
                  </div>
                </div>
              </div>
              <div id="editSubList">
                ${children.map(c => {
                  const cfc = (c.files||[]).length;
                  const clc = (c.links||[]).length;
                  const cmeta = [cfc ? cfc+' file'+(cfc>1?'s':'') : '', clc ? clc+' link'+(clc>1?'s':'') : ''].filter(Boolean).join(', ');
                  return '<div class="admin-subproject-item clay-sm" data-sub-id="'+c.id+'">'+
                    '<div class="admin-sub-left">'+
                      '<div class="admin-sub-icon">'+(c.coverImage ? '<img src="'+c.coverImage+'">' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>')+'</div>'+
                      '<div class="admin-sub-info"><span class="admin-sub-name">'+escHtml(c.title)+'</span>'+(c.description?'<span class="admin-sub-desc">'+escHtml(c.description)+'</span>':'')+(cmeta?'<span class="admin-sub-meta">'+cmeta+'</span>':'')+'</div>'+
                    '</div>'+
                    '<div class="admin-sub-actions">'+
                      '<button type="button" class="admin-sub-edit-btn" data-sub-id="'+c.id+'" title="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>'+
                      '<button type="button" class="admin-sub-del-btn" data-sub-id="'+c.id+'" title="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BA3801" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button>'+
                    '</div>'+
                  '</div>';
                }).join('')}
                ${children.length === 0 ? '<div class="admin-sub-empty"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" style="color:#C8CCD8;"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg><span>No sub-projects yet</span></div>' : ''}
              </div>
            </div>

            <!-- Action buttons -->
            <div class="admin-edit-actions">
              <button class="form-btn form-btn-cancel clay-sm" id="editCancel">Cancel</button>
              <button class="form-btn form-btn-submit clay-btn" id="editSave">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>`;

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('open'));

    // Close handlers
    const closeModal = () => { overlay.classList.remove('open'); setTimeout(() => overlay.remove(), 300); };
    document.getElementById('editModalClose')?.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

    // Cover image
    document.getElementById('editCoverInput')?.addEventListener('change', async function() {
      if (this.files[0]) {
        const b64 = await fileToBase64(this.files[0]);
        document.getElementById('editCoverPreview').innerHTML = '<img src="'+b64+'">';
        this.dataset.base64 = b64;
        document.getElementById('editCoverRemove').style.display = 'inline-flex';
      }
    });
    document.getElementById('editCoverRemove')?.addEventListener('click', () => {
      document.getElementById('editCoverPreview').innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
      document.getElementById('editCoverInput').dataset.base64 = '';
      document.getElementById('editCoverInput').dataset.removeCover = 'true';
      document.getElementById('editCoverRemove').style.display = 'none';
    });

    // Files with preview/download
    let editFiles = JSON.parse(JSON.stringify(p.files || []));
    function renderEditFiles() {
      const list = document.getElementById('editFilesList');
      if (!list) return;
      list.innerHTML = editFiles.map((f, i) => {
        const ext = (f.name||'').split('.').pop().toUpperCase();
        const isImg = f.type && f.type.startsWith('image/');
        const isPdf = f.type === 'application/pdf';
        const previewBtn = (isPdf || isImg) ? '<button type="button" class="admin-file-action-btn admin-file-preview-btn" data-fidx="'+i+'" title="Preview"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></button>' : '';
        const dlBtn = '<button type="button" class="admin-file-action-btn admin-file-dl-btn" data-fidx="'+i+'" title="Download"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg></button>';
        return '<div class="admin-file-card clay-sm">' +
          '<div class="admin-file-card-left">' +
            '<div class="admin-file-card-thumb">' + (isImg && f.data ? '<img src="'+f.data+'">' : '<span>'+escHtml(ext)+'</span>') + '</div>' +
            '<div class="admin-file-card-info">' +
              '<span class="admin-file-card-name">'+escHtml(f.name)+'</span>' +
              (f.description ? '<span class="admin-file-card-desc">'+escHtml(f.description)+'</span>' : '') +
              '<span class="admin-file-card-size">'+formatFileSize(f.size)+'</span>' +
            '</div>' +
          '</div>' +
          '<div class="admin-file-card-right">' +
            '<input class="form-input clay-inset admin-file-desc-input" placeholder="Description..." value="'+escHtml(f.description||'')+'" data-fidx="'+i+'">' +
            '<div class="admin-file-card-btns">' + previewBtn + dlBtn +
              '<button type="button" class="admin-file-action-btn admin-file-remove-btn" data-fidx="'+i+'" title="Remove"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      // Bind file events
      list.querySelectorAll('[data-fidx]').forEach(el => {
        const idx = parseInt(el.dataset.fidx);
        if (el.classList.contains('admin-file-remove-btn')) {
          el.addEventListener('click', () => { editFiles.splice(idx, 1); renderEditFiles(); });
        } else if (el.classList.contains('admin-file-desc-input')) {
          el.addEventListener('input', () => { editFiles[idx].description = el.value; });
        } else if (el.classList.contains('admin-file-preview-btn')) {
          el.addEventListener('click', () => {
            const f = editFiles[idx];
            if (!f || !f.data) return;
            if (f.type === 'application/pdf') {
              const w = window.open('','_blank');
              if (w) { w.document.write('<!DOCTYPE html><html><head><title>'+escHtml(f.name)+'</title><style>body{margin:0;}</style></head><body><iframe src="'+f.data+'" style="width:100%;height:100vh;border:none;"></iframe></body></html>'); w.document.close(); }
            } else if (f.type && f.type.startsWith('image/')) {
              const w = window.open('','_blank');
              if (w) { w.document.write('<!DOCTYPE html><html><head><title>'+escHtml(f.name)+'</title><style>body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#1a1a2e;}</style></head><body><img src="'+f.data+'" style="max-width:100%;max-height:100vh;object-fit:contain;"></body></html>'); w.document.close(); }
            }
          });
        } else if (el.classList.contains('admin-file-dl-btn')) {
          el.addEventListener('click', () => {
            const f = editFiles[idx];
            if (!f || !f.data) return;
            const a = document.createElement('a');
            a.href = f.data;
            a.download = f.name;
            a.click();
          });
        }
      });
    }
    renderEditFiles();
    document.getElementById('editFilesInput')?.addEventListener('change', async function() {
      for (const file of this.files) {
        const b64 = await fileToBase64(file);
        editFiles.push({name:file.name,type:file.type,size:file.size,data:b64,description:''});
      }
      renderEditFiles();
    });

    // Links
    let editLinks = JSON.parse(JSON.stringify(p.links || []));
    function renderEditLinks() {
      const list = document.getElementById('editLinksList');
      if (!list) return;
      list.innerHTML = editLinks.map((l, i) =>
        '<div class="admin-link-row"><input class="form-input clay-inset" placeholder="Label" value="'+escHtml(l.label)+'" data-lidx="'+i+'" data-lfield="label"><input class="form-input clay-inset" placeholder="https://..." value="'+escHtml(l.url)+'" data-lidx="'+i+'" data-lfield="url"><button type="button" class="admin-file-row-remove" data-lidx="'+i+'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>'
      ).join('');
      list.querySelectorAll('[data-lidx]').forEach(el => {
        const idx = parseInt(el.dataset.lidx);
        if (el.classList.contains('admin-file-row-remove')) { el.addEventListener('click', () => { editLinks.splice(idx, 1); renderEditLinks(); }); }
        else { el.addEventListener('input', () => { editLinks[idx][el.dataset.lfield] = el.value; }); }
      });
    }
    renderEditLinks();
    document.getElementById('editLinkBtn')?.addEventListener('click', () => { editLinks.push({label:'',url:''}); renderEditLinks(); });

    // Sub-project management
    let subCoverBase64 = '';
    document.getElementById('editSubCoverInput')?.addEventListener('change', async function() {
      if (this.files[0]) {
        subCoverBase64 = await fileToBase64(this.files[0]);
        document.getElementById('editSubCoverStatus').textContent = this.files[0].name;
      }
    });

    document.getElementById('editAddSubBtn')?.addEventListener('click', () => {
      const form = document.getElementById('editSubAddForm');
      form.style.display = form.style.display === 'none' ? 'block' : 'none';
      if (form.style.display === 'block') document.getElementById('editSubTitle').focus();
    });
    document.getElementById('editSubCancelBtn')?.addEventListener('click', () => {
      document.getElementById('editSubAddForm').style.display = 'none';
      document.getElementById('editSubTitle').value = '';
      document.getElementById('editSubDesc').value = '';
      document.getElementById('editSubTags').value = '';
      subCoverBase64 = '';
      document.getElementById('editSubCoverStatus').textContent = '';
    });

    // Helper to refresh sub-project list in the edit modal
    function refreshSubList() {
      const freshChildren = getChildProjects(p.id);
      const listEl = document.getElementById('editSubList');
      const countEl = document.getElementById('editSubCount');
      if (countEl) countEl.textContent = freshChildren.length;
      if (!listEl) return;
      if (freshChildren.length === 0) {
        listEl.innerHTML = '<div class="admin-sub-empty"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" style="color:#C8CCD8;"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg><span>No sub-projects yet</span></div>';
      } else {
        listEl.innerHTML = freshChildren.map(c => {
          const cfc = (c.files||[]).length; const clc = (c.links||[]).length;
          const cmeta = [cfc ? cfc+' file'+(cfc>1?'s':'') : '', clc ? clc+' link'+(clc>1?'s':'') : ''].filter(Boolean).join(', ');
          return '<div class="admin-subproject-item clay-sm" data-sub-id="'+c.id+'">'+
            '<div class="admin-sub-left">'+
              '<div class="admin-sub-icon">'+(c.coverImage ? '<img src="'+c.coverImage+'">' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>')+'</div>'+
              '<div class="admin-sub-info"><span class="admin-sub-name">'+escHtml(c.title)+'</span>'+(c.description?'<span class="admin-sub-desc">'+escHtml(c.description)+'</span>':'')+(cmeta?'<span class="admin-sub-meta">'+cmeta+'</span>':'')+'</div>'+
            '</div>'+
            '<div class="admin-sub-actions">'+
              '<button type="button" class="admin-sub-edit-btn" data-sub-id="'+c.id+'" title="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>'+
              '<button type="button" class="admin-sub-del-btn" data-sub-id="'+c.id+'" title="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BA3801" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button>'+
            '</div>'+
          '</div>';
        }).join('');
      }
      bindSubListEvents();
    }

    function bindSubListEvents() {
      document.querySelectorAll('#editSubList .admin-sub-edit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const subId = btn.dataset.subId;
          closeModal();
          setTimeout(() => startEditProject(subId), 320);
        });
      });
      document.querySelectorAll('#editSubList .admin-sub-del-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const subId = btn.dataset.subId;
          if (!confirm('Delete this sub-project?')) return;
          projects = projects.filter(x => x.id !== subId);
          saveProjects(projects);
          refreshSubList();
          showToast('Sub-project deleted');
        });
      });
    }
    bindSubListEvents();

    // Create sub-project
    document.getElementById('editSubSaveBtn')?.addEventListener('click', () => {
      const title = document.getElementById('editSubTitle').value.trim();
      if (!title) { showToast('Sub-project title is required', true); return; }
      const sub = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        title: title,
        description: document.getElementById('editSubDesc').value.trim(),
        tags: document.getElementById('editSubTags').value.trim(),
        parentId: p.id,
        coverImage: subCoverBase64 || null,
        files: [], links: [],
        featured: false, createdAt: new Date().toISOString(),
      };
      projects.push(sub);
      saveProjects(projects);
      // Reset form
      document.getElementById('editSubTitle').value = '';
      document.getElementById('editSubDesc').value = '';
      document.getElementById('editSubTags').value = '';
      subCoverBase64 = '';
      document.getElementById('editSubCoverStatus').textContent = '';
      document.getElementById('editSubAddForm').style.display = 'none';
      refreshSubList();
      showToast('Sub-project added!');
    });

    // Save
    document.getElementById('editCancel')?.addEventListener('click', closeModal);
    document.getElementById('editSave')?.addEventListener('click', () => {
      const coverInput = document.getElementById('editCoverInput');
      p.title = document.getElementById('editTitle').value;
      p.description = document.getElementById('editDesc').value;
      p.tags = document.getElementById('editTags').value;
      p.parentId = document.getElementById('editParent').value || null;
      if (coverInput.dataset.base64) p.coverImage = coverInput.dataset.base64;
      if (coverInput.dataset.removeCover === 'true') p.coverImage = null;
      p.files = editFiles;
      p.links = editLinks.filter(l => l.url);
      p.featured = !!document.getElementById('editFeatured').checked;
      saveProjects(projects);
      renderAdminProjectList();
      renderProjects();
      closeModal();
      showToast('Project updated!');
    });
  }


  /* ─── Admin Skills Tab ─── */
  function renderAdminSkills() {
    const main = document.getElementById('adminMain');
    main.innerHTML = `
      <div class="admin-tab-header">
        <div>
          <h3 class="admin-tab-title">Skills (${skills.length})</h3>
          <p class="admin-tab-desc">Add, edit, reorder skills and tools</p>
        </div>
        <button class="admin-add-btn clay-btn" id="adminAddSkill">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          Add Skill
        </button>
      </div>
      <div class="admin-add-form" id="adminSkillAddForm">
        <div class="admin-add-form-inner">
          <form id="adminSkillForm">
            <div class="admin-grid-2">
              <input class="form-input clay-inset" name="name" placeholder="Skill name (e.g. Python)" required>
              <input class="form-input clay-inset" name="category" placeholder="Category (e.g. Languages)">
            </div>
            <div class="admin-grid-2">
              <div class="admin-level-row">
                <span class="admin-level-label">Level: <span id="addLevelVal">80</span>%</span>
                <input type="range" class="admin-level-slider" name="level" min="10" max="100" value="80" id="addLevelSlider">
              </div>
              <input class="form-input clay-inset" name="link" placeholder="Link URL (optional)">
            </div>
            <div class="admin-form-btns">
              <button type="button" class="form-btn form-btn-cancel clay-sm" id="adminSkillCancel">Cancel</button>
              <button type="submit" class="form-btn form-btn-submit clay-btn">Add</button>
            </div>
          </form>
        </div>
      </div>
      <div class="admin-list" id="adminSkillList"></div>`;

    const addForm = document.getElementById('adminSkillAddForm');
    const levelSlider = document.getElementById('addLevelSlider');
    const levelVal = document.getElementById('addLevelVal');
    levelSlider?.addEventListener('input', () => { levelVal.textContent = levelSlider.value; });

    document.getElementById('adminAddSkill')?.addEventListener('click', () => addForm.classList.add('open'));
    document.getElementById('adminSkillCancel')?.addEventListener('click', () => addForm.classList.remove('open'));

    document.getElementById('adminSkillForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      skills.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: fd.get('name'),
        category: fd.get('category') || 'Tools',
        level: Number(fd.get('level')) || 80,
        link: fd.get('link') || null,
        createdAt: new Date().toISOString(),
      });
      saveSkills(skills);
      renderAdminSkillList();
      addForm.classList.remove('open');
      e.target.reset();
      levelVal.textContent = '80';
      showToast('Skill added!');
    });

    renderAdminSkillList();
  }

  function renderAdminSkillList() {
    const list = document.getElementById('adminSkillList');
    if (!list) return;

    if (skills.length === 0) {
      list.innerHTML = `<div class="admin-list-empty">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>
        <p>No skills yet. Add your first one!</p>
      </div>`;
      return;
    }

    list.innerHTML = skills.map((s, idx) => `
      <div class="admin-list-item clay" data-sid="${s.id}">
        <div class="admin-list-item-inner">
          <div class="admin-reorder-btns">
            <button class="admin-reorder-btn" data-action="up" data-id="${s.id}" ${idx === 0 ? 'disabled' : ''}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m18 15-6-6-6 6"/></svg>
            </button>
            <button class="admin-reorder-btn" data-action="down" data-id="${s.id}" ${idx === skills.length - 1 ? 'disabled' : ''}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>
          </div>
          <div class="admin-item-content">
            <div class="admin-item-title-row">
              <span class="admin-item-title">${escHtml(s.name)}</span>
              <span style="border-radius:9999px;padding:2px 8px;font-size:10px;font-weight:700;background:#EDF1FA;color:#4A69B3;">${escHtml(s.category)}</span>
            </div>
            <div class="admin-skill-bar">
              <div class="admin-skill-bar-fill" style="width:${s.level}%"></div>
            </div>
          </div>
          <div class="admin-item-actions">
            <button class="admin-item-action" data-action="edit" data-id="${s.id}" title="Edit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
            </button>
            <button class="admin-item-action" data-action="delete" data-id="${s.id}" title="Delete">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BA3801" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          </div>
        </div>
      </div>`).join('');

    // Bind actions
    list.querySelectorAll('.admin-item-action').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === 'edit') startEditSkill(id);
        else if (action === 'delete') deleteSkill(id);
      });
    });

    list.querySelectorAll('.admin-reorder-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const dir = btn.dataset.action;
        reorderSkill(id, dir);
      });
    });
  }

  function deleteSkill(id) {
    if (!confirm('Delete this skill?')) return;
    skills = skills.filter(s => s.id !== id);
    saveSkills(skills);
    renderAdminSkillList();
    showToast('Skill deleted');
  }

  function reorderSkill(id, dir) {
    const idx = skills.findIndex(s => s.id === id);
    if (idx < 0) return;
    if (dir === 'up' && idx === 0) return;
    if (dir === 'down' && idx === skills.length - 1) return;
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    [skills[idx], skills[swapIdx]] = [skills[swapIdx], skills[idx]];
    saveSkills(skills);
    renderAdminSkillList();
  }

  function startEditSkill(id) {
    const s = skills.find(sk => sk.id === id);
    if (!s) return;
    const item = document.querySelector(`[data-sid="${id}"]`);
    if (!item) return;

    const inner = item.querySelector('.admin-list-item-inner');
    inner.innerHTML = `
      <div class="admin-edit-form">
        <div class="admin-grid-2">
          <input class="form-input clay-inset" id="editSkillName" value="${escHtml(s.name)}">
          <input class="form-input clay-inset" id="editSkillCat" value="${escHtml(s.category)}">
        </div>
        <div class="admin-level-row">
          <span class="admin-level-label">Level: <span id="editLevelVal">${s.level}</span>%</span>
          <input type="range" class="admin-level-slider" id="editLevelSlider" min="10" max="100" value="${s.level}">
          <input class="form-input clay-inset" id="editSkillLink" value="${escHtml(s.link || '')}" placeholder="Link" style="max-width:200px;">
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button class="form-btn form-btn-cancel clay-sm" id="editSkillCancel" style="flex:none;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;">Cancel</button>
          <button class="form-btn form-btn-submit clay-btn" id="editSkillSave" style="flex:none;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700;">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
            Save
          </button>
        </div>
      </div>`;

    const slider = document.getElementById('editLevelSlider');
    const val = document.getElementById('editLevelVal');
    slider?.addEventListener('input', () => { val.textContent = slider.value; });

    document.getElementById('editSkillCancel')?.addEventListener('click', () => renderAdminSkillList());
    document.getElementById('editSkillSave')?.addEventListener('click', () => {
      s.name = document.getElementById('editSkillName').value;
      s.category = document.getElementById('editSkillCat').value;
      s.level = Number(document.getElementById('editLevelSlider').value);
      s.link = document.getElementById('editSkillLink').value || null;
      saveSkills(skills);
      renderAdminSkillList();
      showToast('Skill updated!');
    });
  }

  /* ─── Admin Content Tab ─── */
  function renderAdminContent() {
    const main = document.getElementById('adminMain');
    const groups = ['hero', 'about', 'skills', 'contact', 'sections', 'general'];
    const groupLabels = {
      hero: 'Hero Section',
      about: 'About Section',
      skills: 'Skills Section',
      contact: 'Contact Info',
      sections: 'Section Order & Visibility',
      general: 'General',
    };
    const groupIcons = {
      hero: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
      about: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
      skills: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      contact: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="3" rx="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>',
      sections: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
      general: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    };

    // Settings schema per group
    const settingsSchema = {
      hero: [
        { key: 'hero_status', label: 'Status Text', type: 'text' },
        { key: 'hero_name', label: 'Your Name', type: 'text' },
        { key: 'hero_heading_line1', label: 'Heading Line 1', type: 'text' },
        { key: 'hero_heading_highlight', label: 'Heading Highlight', type: 'text' },
        { key: 'hero_subtitle', label: 'Subtitle', type: 'text' },
        { key: 'hero_description', label: 'Description', type: 'textarea' },
        { key: 'hero_tags', label: 'Tags (comma-separated)', type: 'text' },
      ],
      about: [
        { key: 'about_intro', label: 'Introduction Text', type: 'textarea' },
        { key: 'about_journey1_title', label: 'Journey 1 Title', type: 'text' },
        { key: 'about_journey1_subtitle', label: 'Journey 1 Subtitle', type: 'text' },
        { key: 'about_journey1_desc', label: 'Journey 1 Description', type: 'textarea' },
        { key: 'about_journey2_title', label: 'Journey 2 Title', type: 'text' },
        { key: 'about_journey2_subtitle', label: 'Journey 2 Subtitle', type: 'text' },
        { key: 'about_journey2_desc', label: 'Journey 2 Description', type: 'textarea' },
        { key: 'about_journey3_title', label: 'Journey 3 Title', type: 'text' },
        { key: 'about_journey3_subtitle', label: 'Journey 3 Subtitle', type: 'text' },
        { key: 'about_journey3_desc', label: 'Journey 3 Description', type: 'textarea' },
        { key: 'about_quote', label: 'Quote', type: 'textarea' },
      ],
      skills: [
        { key: 'skills_heading', label: 'Heading Word', type: 'text' },
        { key: 'skills_tools', label: 'Tools & Technologies (comma-separated)', type: 'textarea' },
      ],
      contact: [
        { key: 'contact_email', label: 'Email', type: 'text' },
        { key: 'contact_location', label: 'Location', type: 'text' },
        { key: 'contact_github', label: 'GitHub URL', type: 'text' },
        { key: 'contact_linkedin', label: 'LinkedIn URL', type: 'text' },
        { key: 'contact_twitter', label: 'Twitter URL', type: 'text' },
      ],
      sections: [
        { key: 'section_about_visible', label: 'Show About Section', type: 'toggle' },
        { key: 'section_skills_visible', label: 'Show Skills Section', type: 'toggle' },
        { key: 'section_projects_visible', label: 'Show Projects Section', type: 'toggle' },
        { key: 'section_contact_visible', label: 'Show Contact Section', type: 'toggle' },
      ],
      general: [
        { key: 'site_name', label: 'Site Name', type: 'text' },
        { key: 'footer_text', label: 'Footer Text', type: 'text' },
        { key: 'footer_love', label: 'Footer Love Text', type: 'text' },
      ],
    };

    let activeGroup = 'hero';

    function render() {
      const schema = settingsSchema[activeGroup] || [];

      main.innerHTML = `
        <div class="admin-tab-header">
          <div>
            <h3 class="admin-tab-title">Site Content</h3>
            <p class="admin-tab-desc">Edit all text, links, and section placement</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="admin-unsaved-badge" id="unsavedBadge" style="display:none;">Unsaved changes</span>
            <button class="admin-save-btn clay-btn" id="adminSaveBtn" disabled>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              Save
            </button>
          </div>
        </div>
        <div class="admin-content-groups" id="contentGroups">
          ${groups.map(g => `
            <button class="admin-content-group-btn ${activeGroup === g ? 'active' : ''}" data-group="${g}">
              ${groupIcons[g]} ${groupLabels[g]}
            </button>`).join('')}
        </div>
        <div class="admin-settings-list" id="settingsList">
          ${schema.map(s => {
            const val = settings[s.key] || '';
            if (s.type === 'toggle') {
              return `<div class="admin-setting-toggle">
                <span class="admin-setting-toggle-name">${s.label}</span>
                <button data-key="${s.key}" data-type="toggle" class="admin-toggle-btn">
                  ${val === 'true'
                    ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>'
                    : '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8CCD8" stroke-width="2" stroke-linecap="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12h8"/></svg>'}
                </button>
              </div>`;
            }
            if (s.type === 'textarea') {
              return `<div class="admin-setting-item">
                <label class="admin-setting-label">${s.label}</label>
                <textarea class="form-textarea clay-inset" data-key="${s.key}" data-type="text" rows="3">${escHtml(val)}</textarea>
              </div>`;
            }
            return `<div class="admin-setting-item">
              <label class="admin-setting-label">${s.label}</label>
              <input class="form-input clay-inset" data-key="${s.key}" data-type="text" value="${escHtml(val)}">
            </div>`;
          }).join('')}
        </div>`;

      // Bind group buttons
      document.querySelectorAll('#contentGroups .admin-content-group-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeGroup = btn.dataset.group;
          render();
        });
      });

      // Bind inputs for change tracking
      let hasChanges = false;
      const badge = document.getElementById('unsavedBadge');
      const saveBtn = document.getElementById('adminSaveBtn');

      document.querySelectorAll('#settingsList [data-key]').forEach(input => {
        const handler = () => {
          if (!hasChanges) {
            hasChanges = true;
            if (badge) badge.style.display = '';
            if (saveBtn) saveBtn.disabled = false;
          }
        };
        input.addEventListener('input', handler);
        if (input.dataset.type === 'toggle') {
          input.addEventListener('click', () => {
            const key = input.dataset.key;
            const isOn = settings[key] === 'true';
            // Toggle the icon immediately
            input.innerHTML = !isOn
              ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A69B3" stroke-width="2" stroke-linecap="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>'
              : '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8CCD8" stroke-width="2" stroke-linecap="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12h8"/></svg>';
            handler();
          });
        }
      });

      // Save button
      saveBtn?.addEventListener('click', () => {
        document.querySelectorAll('#settingsList [data-key]').forEach(input => {
          const key = input.dataset.key;
          if (input.dataset.type === 'toggle') {
            settings[key] = settings[key] === 'true' ? 'false' : 'true';
          } else {
            settings[key] = input.value;
          }
        });
        saveSettings(settings);
        applySettings();
        hasChanges = false;
        if (badge) badge.style.display = 'none';
        if (saveBtn) saveBtn.disabled = true;
        showToast('Settings saved!');
        render(); // Re-render to show updated toggle states
      });
    }

    render();
  }

  /* ─── Admin Password Tab ─── */
  function renderAdminPassword() {
    const main = document.getElementById('adminMain');
    main.innerHTML = `
      <div class="admin-tab-header">
        <div>
          <h3 class="admin-tab-title">Change Password</h3>
          <p class="admin-tab-desc">Update your admin login password</p>
        </div>
      </div>
      <div class="admin-pwd-card clay">
        <div class="admin-pwd-card-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--rust)" stroke-width="2" stroke-linecap="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <h4 class="admin-pwd-card-title">Security Settings</h4>
        <p class="admin-pwd-card-desc">Your password is stored as a SHA-256 hash and never saved in plain text.</p>
      </div>
      <form id="changePwdForm">
        <div class="admin-pwd-section">
          <div class="admin-pwd-field">
            <label class="admin-setting-label">Current Password</label>
            <input type="password" class="form-input clay-inset" id="pwdCurrent" placeholder="Enter current password" required>
          </div>
          <div class="admin-pwd-row">
            <div class="admin-pwd-field">
              <label class="admin-setting-label">New Password</label>
              <input type="password" class="form-input clay-inset" id="pwdNew" placeholder="Enter new password" required minlength="4">
            </div>
            <div class="admin-pwd-field">
              <label class="admin-setting-label">Confirm New Password</label>
              <input type="password" class="form-input clay-inset" id="pwdConfirm" placeholder="Confirm new password" required minlength="4">
            </div>
          </div>
          <div id="pwdError" class="admin-pwd-error" style="display:none;"></div>
          <button type="submit" class="admin-pwd-btn clay-btn" id="pwdChangeBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Update Password
          </button>
        </div>
      </form>`;

    // Change password handler
    document.getElementById('changePwdForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentInput = document.getElementById('pwdCurrent');
      const newInput = document.getElementById('pwdNew');
      const confirmInput = document.getElementById('pwdConfirm');
      const errorEl = document.getElementById('pwdError');
      const btn = document.getElementById('pwdChangeBtn');
      const currentPwd = currentInput.value;
      const newPwd = newInput.value;
      const confirmPwd = confirmInput.value;

      errorEl.style.display = 'none';

      if (newPwd !== confirmPwd) {
        errorEl.textContent = 'New passwords do not match';
        errorEl.style.display = 'flex';
        return;
      }
      if (newPwd.length < 4) {
        errorEl.textContent = 'New password must be at least 4 characters';
        errorEl.style.display = 'flex';
        return;
      }

      btn.disabled = true;
      btn.innerHTML = 'Updating...';

      const encoder = new TextEncoder();
      crypto.subtle.digest('SHA-256', encoder.encode(currentPwd)).then(hashBuf => {
        const hashArr = Array.from(new Uint8Array(hashBuf));
        const hashHex = hashArr.map(b => b.toString(16).padStart(2, '0')).join('');

        if (hashHex !== getPasswordHash()) {
          errorEl.textContent = 'Current password is incorrect';
          errorEl.style.display = 'flex';
          btn.disabled = false;
          btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Update Password';
          return;
        }

        crypto.subtle.digest('SHA-256', encoder.encode(newPwd)).then(newHashBuf => {
          const newHashArr = Array.from(new Uint8Array(newHashBuf));
          const newHashHex = newHashArr.map(b => b.toString(16).padStart(2, '0')).join('');
          setPasswordHash(newHashHex);
          currentInput.value = '';
          newInput.value = '';
          confirmInput.value = '';
          btn.disabled = false;
          btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Update Password';
          showToast('Password updated successfully!');
        });
      });
    });
  }

  /* ─── Admin Messages Tab ─── */
  function renderAdminMessages() {
    const main = document.getElementById('adminMain');
    const messages = loadMessages();
    const unread = messages.filter(m => !m.read).length;
    const total = messages.length;

    // Update badge
    const badge = document.getElementById('adminMessagesBadge');
    if (badge) {
      if (unread > 0) {
        badge.style.display = 'inline-flex';
        badge.textContent = unread > 99 ? '99+' : unread;
      } else {
        badge.style.display = 'none';
      }
    }

    let html = `
      <div class="admin-tab-header">
        <div>
          <h3 class="admin-tab-title">Messages${unread > 0 ? ' <span style="color:var(--rust);font-size:14px;">(' + unread + ' new)</span>' : ''}</h3>
          <p class="admin-tab-desc">${total} message${total !== 1 ? 's' : ''} received</p>
        </div>
        ${total > 0 ? '<button class="admin-list-add-btn clay-btn" id="clearAllMessages"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg> Clear All</button>' : ''}
      </div>`;

    if (total === 0) {
      html += '<div class="admin-list-empty"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg><p>No messages yet. They will appear here when visitors use the contact form.</p></div>';
    } else {
      html += '<div class="admin-messages-list">';
      messages.forEach((m) => {
        const date = new Date(m.createdAt);
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const isUnread = !m.read;
        html += '<div class="admin-msg-item' + (isUnread ? ' admin-msg-unread' : '') + '" data-msg-id="' + m.id + '">' +
          '<div class="admin-msg-dot" style="background:' + (isUnread ? 'var(--rust)' : 'var(--muted-text)') + ';"></div>' +
          '<div class="admin-msg-content" data-msg-id="' + m.id + '">' +
            '<div class="admin-msg-header">' +
              '<span class="admin-msg-name">' + escHtml(m.name) + '</span>' +
              '<span class="admin-msg-time">' + dateStr + ' · ' + timeStr + '</span>' +
            '</div>' +
            '<div class="admin-msg-email-row">' +
              '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' +
              '<span>' + escHtml(m.email) + '</span>' +
            '</div>' +
            '<p class="admin-msg-subject">' + escHtml(m.subject) + '</p>' +
            '<p class="admin-msg-text">' + escHtml(m.message) + '</p>' +
            '<div class="admin-msg-actions">' +
              (!m.read ? '<button class="admin-msg-btn admin-msg-mark-read" data-msg-id="' + m.id + '" title="Mark as read"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Mark Read</button>' : '') +
              '<button class="admin-msg-btn admin-msg-reply" data-email="' + escHtml(m.email) + '" data-name="' + escHtml(m.name) + '" title="Reply"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7z"/></svg> Reply</button>' +
              '<button class="admin-msg-btn admin-msg-delete" data-msg-id="' + m.id + '" title="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg> Delete</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      });
      html += '</div>';
    }

    main.innerHTML = html;

    // Bind events
    document.getElementById('clearAllMessages')?.addEventListener('click', () => {
      if (confirm('Delete all messages?')) {
        saveMessages([]);
        renderAdminMessages();
        showToast('All messages cleared');
      }
    });

    document.querySelectorAll('.admin-msg-mark-read').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const msgs = loadMessages();
        const msg = msgs.find(m => m.id === btn.dataset.msgId);
        if (msg) { msg.read = true; saveMessages(msgs); renderAdminMessages(); }
      });
    });

    document.querySelectorAll('.admin-msg-reply').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const email = btn.dataset.email;
        const name = btn.dataset.name;
        window.open('mailto:' + email + '?subject=Re: Your message from my portfolio');
        showToast('Opening email client for ' + name);
      });
    });

    document.querySelectorAll('.admin-msg-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const msgs = loadMessages();
        const filtered = msgs.filter(m => m.id !== btn.dataset.msgId);
        saveMessages(filtered);
        renderAdminMessages();
        showToast('Message deleted');
      });
    });

    // Click on message to mark as read
    document.querySelectorAll('.admin-msg-content').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.admin-msg-btn')) return;
        const msgs = loadMessages();
        const msg = msgs.find(m => m.id === el.dataset.msgId);
        if (msg && !msg.read) { msg.read = true; saveMessages(msgs); renderAdminMessages(); }
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     ENHANCEMENTS — Cooler Effects
     ═══════════════════════════════════════════════════════════ */

  /* ─── Scroll Progress Bar ─── */
  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ─── Parallax Blobs ─── */
  function initParallaxBlobs() {
    const hero = document.getElementById('hero');
    const blobs = hero?.querySelectorAll('.hero-blob-left, .hero-blob-right, .hero-blob-center');
    if (!blobs || !blobs.length) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroH = hero.offsetHeight;
      if (scrollY > heroH) return;
      const factor = scrollY / heroH;
      blobs.forEach((blob, i) => {
        const speed = [0.3, 0.2, 0.15][i] || 0.2;
        blob.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  }

  /* ─── 3D Tilt on Cards ─── */
  function initTiltCards() {
    const cards = document.querySelectorAll('.journey-card, .skill-card, .project-card, .quote-card, .info-card');
    cards.forEach(card => {
      card.classList.add('tilt-card');
      card.style.position = 'relative';
      card.style.overflow = 'hidden';

      // Add shine element
      const shine = document.createElement('div');
      shine.className = 'tilt-shine';
      card.appendChild(shine);

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateY = ((x - cx) / cx) * 5;
        const rotateX = -((y - cy) / cy) * 5;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.setProperty('--tilt-x', (x / rect.width * 100) + '%');
        card.style.setProperty('--tilt-y', (y / rect.height * 100) + '%');
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ─── Cursor Glow ─── */
  function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      glow.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
      glow.classList.remove('active');
    });
  }

  /* ─── Magnetic Buttons ─── */
  function initMagneticButtons() {
    const buttons = document.querySelectorAll('.cta-btn, .clay-btn, .send-btn');
    buttons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-3px) scale(1.02)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
      btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'transform 0.15s ease-out';
      });
    });
  }

  /* ─── Enhanced Cursor Glow ─── */
  function initEnhancedCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;
    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glow.classList.add('active');
    });
    
    document.addEventListener('mouseleave', () => {
      glow.classList.remove('active');
    });
    
    function animate() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top = glowY + 'px';
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ─── Typing Text Animation ─── */
  function initTypingAnimation() {
    const highlight = document.getElementById('heroHighlight');
    if (!highlight) return;
    const words = ['Creative', 'Passionate', 'Innovative', 'Dedicated', 'Curious'];
    let wordIndex = 0, charIndex = 0, isDeleting = false;
    
    function type() {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        charIndex--;
        highlight.textContent = currentWord.substring(0, charIndex);
      } else {
        charIndex++;
        highlight.textContent = currentWord.substring(0, charIndex);
      }
      
      let delay = isDeleting ? 60 : 120;
      
      if (!isDeleting && charIndex === currentWord.length) {
        delay = 2500;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 400;
      }
      
      setTimeout(type, delay);
    }
    
    setTimeout(type, 1500);
  }

  /* ─── 3D Tilt Effect on Cards ─── */
  function initTiltCards() {
    const cards = document.querySelectorAll('.project-card, .journey-card, .skill-card');
    cards.forEach(card => {
      card.classList.add('tilt-card');
      
      // Add shine overlay
      const shine = document.createElement('div');
      shine.className = 'tilt-shine';
      card.style.position = 'relative';
      card.appendChild(shine);
      
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const tiltX = (0.5 - y) * 8;
        const tiltY = (x - 0.5) * 8;
        
        card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
        card.style.setProperty('--tilt-x', (x * 100) + '%');
        card.style.setProperty('--tilt-y', (y * 100) + '%');
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ─── Enhanced Scroll Progress ─── */
  function initEnhancedScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ─── Ripple Effect on Clay Buttons ─── */
  function initRippleEffects() {
    const buttons = document.querySelectorAll('.clay-btn, .cta-btn, .send-btn, .cta-btn-primary, .cta-btn-secondary');
    buttons.forEach(btn => {
      btn.classList.add('clay-ripple');
      
      btn.addEventListener('mousedown', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        btn.style.setProperty('--ripple-x', x + '%');
        btn.style.setProperty('--ripple-y', y + '%');
      });
    });
  }

  /* ─── Page Load Animation ─── */
  function initPageLoader() {
    // Create loader element
    const loader = document.createElement('div');
    loader.className = 'page-loading';
    loader.id = 'pageLoader';
    loader.innerHTML = `
      <div class="page-loader">
        <div class="page-loader-dots">
          <div class="page-loader-dot"></div>
          <div class="page-loader-dot"></div>
          <div class="page-loader-dot"></div>
        </div>
      </div>
    `;
    document.body.prepend(loader);
    
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loaded');
        // Trigger hero reveal with stagger
        document.querySelectorAll('.hero-content .reveal').forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 120);
        });
        setTimeout(() => loader.remove(), 700);
      }, 600);
    });
    
    // Fallback: remove loader after 3s even if load event doesn't fire
    setTimeout(() => {
      if (loader.parentNode) {
        loader.classList.add('loaded');
        document.querySelectorAll('.hero-content .reveal').forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 120);
        });
        setTimeout(() => loader.remove(), 700);
      }
    }, 3000);
  }

  /* ─── Parallax Blobs on Scroll ─── */
  function initParallaxBlobs() {
    const blobs = [
      { el: document.querySelector('.hero-blob-left'), speed: 0.03 },
      { el: document.querySelector('.hero-blob-right'), speed: -0.04 },
      { el: document.querySelector('.hero-blob-center'), speed: 0.05 },
    ];
    
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      blobs.forEach(({ el, speed }) => {
        if (el) {
          el.style.transform = `translateY(${scrollY * speed}px)` + 
            (el.classList.contains('hero-blob-center') ? ' translateX(-50%)' : '');
        }
      });
    }, { passive: true });
  }

  /* ─── Hero Content Entrance Animation ─── */
  function initHeroEntrance() {
    // The page loader handles the hero entrance, but we make sure non-hero
    // reveals still work with IntersectionObserver after a delay
    setTimeout(() => {
      initScrollReveal();
      initSkillBars();
    }, 100);
  }

  /* ─── Enhanced Stagger Reveals ─── */
  function initStaggerReveals() {
    // Add stagger-children to journey-list, skills-grid, tools-tags, contact-info
    const staggerSelectors = ['.journey-list', '.skills-grid', '.tools-tags', '.contact-info', '.social-links'];
    staggerSelectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => el.classList.add('stagger-children'));
    });

    // Add direction reveals for contact grid
    const contactInfo = document.querySelector('.contact-info');
    if (contactInfo) contactInfo.classList.add('reveal-left');
    const contactForm = document.querySelector('.contact-form-wrapper');
    if (contactForm) contactForm.classList.add('reveal-right');

    // Add reveal-scale to quote card and projects empty state
    document.querySelectorAll('.quote-card, .projects-empty').forEach(el => el.classList.add('reveal-scale'));

    // Add stagger to projects-grid
    document.querySelectorAll('.projects-grid').forEach(el => el.classList.add('stagger-children'));

    // Observe stagger-children containers
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '-40px' });

    document.querySelectorAll('.stagger-children, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      observer.observe(el);
    });
  }

  /* ─── Hero Scroll Parallax Fade ─── */
  function initHeroScrollFade() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroH = hero.offsetHeight;
      if (scrollY > heroH * 0.6) {
        hero.classList.add('faded');
      } else {
        hero.classList.remove('faded');
      }
    }, { passive: true });
  }

  /* ─── Skill Bar Glow Activation ─── */
  function initSkillBarGlow() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.skill-bar-fill');
          fills.forEach((fill, i) => {
            setTimeout(() => fill.classList.add('active'), 400 + i * 200);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
  }

  /* ─── CTA Button Mouse Glow ─── */
  function initCTAGlow() {
    document.querySelectorAll('.cta-btn').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width * 100);
        const y = ((e.clientY - rect.top) / rect.height * 100);
        btn.style.setProperty('--btn-x', x + '%');
        btn.style.setProperty('--btn-y', y + '%');
      });
    });
  }

  /* ─── Magnetic Buttons (Enhanced) ─── */
  function initMagneticButtons() {
    const buttons = document.querySelectorAll('.cta-btn, .send-btn, .nav-item');
    buttons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const strength = btn.classList.contains('nav-item') ? 0.08 : 0.15;
        btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => btn.style.transition = '', 400);
      });
      btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'transform 0.15s ease-out';
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════
     INITIALIZATION
     ═══════════════════════════════════════════════════════════ */

  function init() {
    applySettings();
    renderProjects();
    initContactForm();
    initScrollSpy();
    initMobileNav();
    initScrollReveal();
    initSkillBars();
    initAvatar3D();
    initName3DTilt();
    initAdminPanel();
    initProjectDetail();

    // Enhanced features
    initEnhancedCursorGlow();
    initTypingAnimation();
    initTiltCards();
    initEnhancedScrollProgress();
    initRippleEffects();
    initPageLoader();
    initParallaxBlobs();

    // New animations
    initStaggerReveals();
    initHeroScrollFade();
    initSkillBarGlow();
    initCTAGlow();
    initMagneticButtons();

    // Initialize Lucide icons if available
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
