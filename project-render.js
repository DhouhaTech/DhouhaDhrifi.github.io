  /* ─── Render Projects ─── */
  function getRootProjects() { return projects.filter(p => !p.parentId); }
  function getChildProjects(pid) { return projects.filter(p => p.parentId === pid); }
  function fileToBase64(file) {
    return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  }

  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const filterContainer = document.getElementById('filterTags');
    if (!grid) return;
    const roots = getRootProjects();
    if (roots.length === 0) { grid.innerHTML = ''; grid.appendChild(createEmptyState()); filterContainer.style.display = 'none'; return; }
    const allTags = [...new Set(projects.flatMap(p => (p.tags||'').split(',').map(t=>t.trim()).filter(Boolean)))];
    if (allTags.length > 0) {
      filterContainer.style.display = 'flex';
      filterContainer.innerHTML = `<button class="filter-tag clay-sm active" data-filter="">All</button>` + allTags.map(t => `<button class="filter-tag clay-sm" data-filter="${escHtml(t)}">#${escHtml(t)}</button>`).join('');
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
    grid.querySelectorAll('.project-action-btn[data-id]').forEach(btn => {
      btn.addEventListener('click', () => { const expand = document.getElementById('expand-' + btn.dataset.id); if (expand) { const isOpen = expand.classList.toggle('open'); btn.innerHTML = isOpen ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg> Less' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg> Details'; } });
    });
    grid.querySelectorAll('.file-preview-btn[data-idx]').forEach(btn => {
      btn.addEventListener('click', () => { const p = projects.find(x => x.id === btn.dataset.pid); if (!p || !p.files) return; const f = p.files[parseInt(btn.dataset.idx)]; if (!f) return; if (f.type === 'application/pdf' && f.data) { const w = window.open('','_blank'); if (w) { w.document.write('<iframe src="' + f.data + '" style="width:100%;height:100vh;border:none;"></iframe>'); w.document.title = f.name; } } else if (f.data) { const a = document.createElement('a'); a.href = f.data; a.download = f.name; a.click(); } });
    });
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
    const linksHtml = (p.links&&p.links.length>0) ? '<div class="project-card-links">' + p.links.map(l=>'<a href="' + escHtml(l.url) + '" target="_blank" rel="noopener" class="project-link-pill clay-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>' + escHtml(l.label||l.url) + '</a>').join('') + '</div>' : '';
    const childrenHtml = children.length>0 ? '<div class="project-card-actions-bar">' + children.length + ' sub-project' + (children.length>1?'s':'') + '</div><div class="project-card-children">' + children.map(c=>createProjectCard(c,false)).join('') + '</div>' : '';
    const filesHtml = (p.files&&p.files.length>0) ? '<div class="project-card-files">' + p.files.map((f,i)=>{ const ext = (f.name||'').split('.').pop().toUpperCase(); const isPdf = f.type==='application/pdf'; const isImg = f.type&&f.type.startsWith('image/'); const icon = isPdf ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>Preview' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>Download'; return '<div class="project-file-item clay-sm"><div class="project-file-icon">' + (isImg&&f.data?'<img src="'+f.data+'" alt="'+escHtml(f.name)+'">':'<span class="project-file-ext">'+escHtml(ext)+'</span>') + '</div><div class="project-file-info"><span class="project-file-name">' + escHtml(f.name) + '</span>' + (f.description?'<span class="project-file-desc">' + escHtml(f.description) + '</span>':'') + '</div><button class="file-preview-btn clay-sm" data-pid="' + p.id + '" data-idx="' + i + '">' + icon + '</button></div>'; }).join('') + '</div>' : '';
    const expandContent = filesHtml + linksHtml + '<p class="project-expand-label">Full Description</p><p class="project-expand-text">' + escHtml(p.description) + '</p>';
    const fileCount = (p.files||[]).length; const linkCount = (p.links||[]).length;
    const detailsLabel = (fileCount||linkCount) ? ' (' + fileCount + ' file' + (fileCount!==1?'s':'') + ', ' + linkCount + ' link' + (linkCount!==1?'s':'') + ')' : '';
    return '<div class="project-card clay' + (!isRoot?' project-card-child':'') + '">' + featuredBadge + coverHtml + '<div class="project-card-body"><div class="project-card-date"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>' + dateStr + '</div><h3 class="project-card-title">' + escHtml(p.title) + '</h3><p class="project-card-desc">' + escHtml(p.description) + '</p>' + (tags.length>0?'<div class="project-card-tags">' + tags.map(t=>'<span class="project-tag">' + escHtml(t) + '</span>').join('') + '</div>':'') + '<div class="project-card-actions"><button class="project-action-btn clay-sm" data-id="' + p.id + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>Details' + detailsLabel + '</button></div></div>' + childrenHtml + '<div class="project-expand" id="expand-' + p.id + '"><div class="project-expand-inner">' + expandContent + '</div></div></div>';
  }

