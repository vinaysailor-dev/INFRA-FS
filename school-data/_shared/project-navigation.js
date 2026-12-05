(() => {
  const script = document.currentScript;
  if (!script) return;
  const projectBase = new URL(script.dataset.base || '.', document.baseURI);
  const cssUrl = new URL('project-navigation.css', script.src);

  function loadStyles() {
    if (document.querySelector('link[data-project-navigation-style]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl.href;
    link.dataset.projectNavigationStyle = '';
    document.head.appendChild(link);
  }

  function render(project) {
    if (!project || !Array.isArray(project.files) || document.querySelector('.project-navigation')) return;
    loadStyles();
    const nav = document.createElement('details');
    nav.className = 'project-navigation';
    const summary = document.createElement('summary');
    summary.className = 'project-navigation__summary';
    summary.setAttribute('aria-label', `${project.name} project menu`);
    const title = document.createElement('span');
    title.className = 'project-navigation__title';
    const school = document.createElement('span');
    school.className = 'project-navigation__school';
    school.textContent = `${project.school} · Project`;
    const name = document.createElement('span');
    name.className = 'project-navigation__name';
    name.textContent = project.name;
    title.append(school, name);
    const arrow = document.createElement('span');
    arrow.className = 'project-navigation__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '⌄';
    summary.append(title, arrow);

    const menu = document.createElement('nav');
    menu.className = 'project-navigation__menu';
    menu.setAttribute('aria-label', 'Project files');
    const currentPath = decodeURI(location.pathname).toLowerCase();
    project.files.forEach(file => {
      const link = document.createElement('a');
      link.className = 'project-navigation__link';
      link.textContent = file.label;
      if (file.external) {
        link.href = file.path;
        link.target = '_blank';
        link.rel = 'noopener';
      } else {
        link.href = new URL(file.path.split('/').map(encodeURIComponent).join('/'), projectBase).href;
        if (decodeURI(new URL(link.href).pathname).toLowerCase() === currentPath) {
          link.setAttribute('aria-current', 'page');
        }
      }
      link.addEventListener('click', () => { nav.open = false; });
      menu.appendChild(link);
    });
    nav.append(summary, menu);
    document.body.appendChild(nav);
    document.addEventListener('click', event => {
      if (!nav.contains(event.target)) nav.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') nav.open = false;
    });
  }

  try {
    render(JSON.parse(script.dataset.project || '{}'));
  } catch (error) {
    console.error('Project navigation could not be loaded.', error);
  }
})();
