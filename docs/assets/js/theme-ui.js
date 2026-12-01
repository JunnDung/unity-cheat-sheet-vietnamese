(function () {
  const THEME_STORAGE_KEY = 'ucs-theme';
  const OPEN_GROUPS_KEY = 'ucs-open-sidebar-groups';

  const CATEGORY_LABELS = {
    'unity-6': 'Unity 6 & Di trú',
    basics: 'Cơ bản',
    'movement-rotation': 'Di chuyển & Xoay',
    physics: 'Vật lý & Điều khiển',
    'ai-navigation': 'AI & NavMesh',
    input: 'Đầu vào (Input)',
    ui: 'Giao diện (UI)',
    animation: 'Hoạt ảnh',
    audio: 'Âm thanh',
    scripting: 'Lập trình (Scripting)',
    performance: 'Hiệu năng & GC',
    architecture: 'Kiến trúc dự án',
    'design-patterns': 'Mẫu thiết kế',
    'practical-use-cases': 'Ứng dụng thực tế',
    shortcuts: 'Phím tắt Editor'
  };

  let tocObserver = null;

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const toggleBtn = document.getElementById('ucs-theme-toggle');
    if (toggleBtn) {
      const isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'
      );
      toggleBtn.title = isDark ? 'Chế độ sáng' : 'Chế độ tối';
      const sunIcon = toggleBtn.querySelector('.icon-sun');
      const moonIcon = toggleBtn.querySelector('.icon-moon');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'block' : 'none';
        moonIcon.style.display = isDark ? 'none' : 'block';
      }
    }
  }

  function setSidebarOpen(open) {
    document.body.classList.toggle('ucs-sidebar-open', open);
    const backdrop = document.getElementById('ucs-backdrop');
    const menuBtn = document.getElementById('ucs-menu-btn');
    if (backdrop) backdrop.classList.toggle('is-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
  }

  function focusSearch() {
    if (window.innerWidth <= 860) {
      setSidebarOpen(true);
    }
    const input = document.querySelector('.sidebar .search input[type="search"]');
    if (input) {
      setTimeout(function () {
        input.focus();
        input.select();
      }, 40);
    }
  }

  function loadOpenGroups() {
    try {
      const raw = sessionStorage.getItem(OPEN_GROUPS_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch (_) {}
    return null;
  }

  function saveOpenGroups(set) {
    try {
      sessionStorage.setItem(OPEN_GROUPS_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  function setupCollapsibleSidebar() {
    const topList = document.querySelector('.sidebar-nav > ul');
    if (!topList) return;

    const savedGroups = loadOpenGroups();
    const openGroups = savedGroups || new Set();
    const defaultOpenIndices = new Set([1, 2, 7]); // Unity 6, Cơ bản, Lập trình

    Array.from(topList.children).forEach(function (li, idx) {
      const childUl = li.querySelector(':scope > ul');
      if (!childUl) return;

      // Extract category title cleanly
      let labelText = '';
      if (!li.classList.contains('ucs-cat-group')) {
        const directP = li.querySelector(':scope > p');
        if (directP) {
          labelText = directP.textContent.trim();
          directP.remove();
        } else {
          // Text nodes directly inside <li> before <ul>
          const textNodes = [];
          Array.from(li.childNodes).forEach(function (node) {
            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
              textNodes.push(node);
            }
          });
          labelText = textNodes.map(function (n) { return n.textContent.trim(); }).join(' ');
          textNodes.forEach(function (n) { n.remove(); });
        }

        if (!labelText) return;

        li.classList.add('ucs-cat-group');
        li.setAttribute('data-cat-name', labelText);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ucs-cat-toggle';
        btn.innerHTML =
          '<span>' +
          labelText.replace(/</g, '&lt;') +
          '</span>' +
          '<svg class="ucs-cat-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

        btn.addEventListener('click', function () {
          const nowOpen = !li.classList.contains('is-open');
          li.classList.toggle('is-open', nowOpen);
          btn.setAttribute('aria-expanded', String(nowOpen));
          const current = loadOpenGroups() || openGroups;
          if (nowOpen) current.add(labelText);
          else current.delete(labelText);
          saveOpenGroups(current);
        });

        li.insertBefore(btn, childUl);
      }

      const catName = li.getAttribute('data-cat-name') || '';
      const hasActive = Boolean(li.querySelector('li.active'));
      const shouldOpen =
        hasActive ||
        (savedGroups ? savedGroups.has(catName) : defaultOpenIndices.has(idx));

      li.classList.toggle('is-open', shouldOpen);
      const toggle = li.querySelector(':scope > .ucs-cat-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', String(shouldOpen));
    });
  }

  function buildPageToc(section, isHome) {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }

    const tocAside = document.getElementById('ucs-toc-aside');
    const existingInline = section.querySelector('.ucs-inline-toc');
    if (existingInline) existingInline.remove();

    if (isHome) {
      document.body.classList.add('ucs-no-toc');
      if (tocAside) tocAside.innerHTML = '';
      return;
    }

    const headings = Array.from(section.querySelectorAll('h2[id], h3[id]'));
    if (headings.length < 2) {
      document.body.classList.add('ucs-no-toc');
      if (tocAside) tocAside.innerHTML = '';
      return;
    }

    document.body.classList.remove('ucs-no-toc');

    function createTocItems(isInline) {
      const ul = document.createElement('ul');
      if (!isInline) ul.className = 'ucs-toc-list';

      headings.forEach(function (h) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.className = 'ucs-toc-link' + (h.tagName === 'H3' ? ' is-h3' : '');
        a.href = '#' + h.id;
        a.setAttribute('data-target-id', h.id);
        a.textContent = h.textContent.replace(/#$/, '').trim();
        a.addEventListener('click', function (e) {
          e.preventDefault();
          h.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (isInline) {
            const details = a.closest('details');
            if (details) details.open = false;
          }
        });
        li.appendChild(a);
        ul.appendChild(li);
      });

      return ul;
    }

    // Desktop sticky right TOC
    if (tocAside) {
      tocAside.innerHTML = '<p class="ucs-toc-title">Trong trang này</p>';
      tocAside.appendChild(createTocItems(false));
    }

    // Mobile/Tablet collapsible inline TOC right after H1
    const h1 = section.querySelector('h1');
    if (h1) {
      const details = document.createElement('details');
      details.className = 'ucs-inline-toc';
      details.innerHTML =
        '<summary><span>Trong trang này (' +
        headings.length +
        ' mục)</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>';
      details.appendChild(createTocItems(true));
      h1.insertAdjacentElement('afterend', details);
    }

    // Scroll-Spy via IntersectionObserver
    const tocLinks = tocAside ? Array.from(tocAside.querySelectorAll('.ucs-toc-link')) : [];
    function setActiveId(id) {
      tocLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-target-id') === id);
      });
    }

    if (headings[0]) setActiveId(headings[0].id);

    if ('IntersectionObserver' in window && tocLinks.length > 0) {
      tocObserver = new IntersectionObserver(
        function (entries) {
          const visible = entries.filter(function (entry) {
            return entry.isIntersecting;
          });
          if (visible.length > 0) {
            setActiveId(visible[0].target.id);
          }
        },
        {
          rootMargin: '-72px 0px -70% 0px',
          threshold: 0
        }
      );
      headings.forEach(function (h) {
        tocObserver.observe(h);
      });
    }
  }

  function initHeaderInteractions() {
    applyTheme(getPreferredTheme());

    const themeBtn = document.getElementById('ucs-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {}
        applyTheme(next);
      });
    }

    const menuBtn = document.getElementById('ucs-menu-btn');
    const backdrop = document.getElementById('ucs-backdrop');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        setSidebarOpen(!document.body.classList.contains('ucs-sidebar-open'));
      });
    }
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setSidebarOpen(false);
      });
    }

    const searchBtn = document.getElementById('ucs-search-trigger');
    if (searchBtn) {
      searchBtn.addEventListener('click', focusSearch);
    }

    const backTopBtn = document.getElementById('ucs-back-top');
    if (backTopBtn) {
      backTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusSearch();
        return;
      }
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(
          (document.activeElement && document.activeElement.tagName) || ''
        )
      ) {
        e.preventDefault();
        focusSearch();
        return;
      }
      if (e.key === 'Escape') {
        setSidebarOpen(false);
      }
    });

    let ticking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const docHeight =
            document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

          const bar = document.getElementById('ucs-progress');
          if (bar) bar.style.width = progress.toFixed(1) + '%';

          if (backTopBtn) {
            backTopBtn.classList.toggle('is-visible', scrollTop > 360);
          }
          ticking = false;
        });
      },
      { passive: true }
    );

    document.addEventListener('click', function (e) {
      if (window.innerWidth > 860) return;
      const anchor = e.target.closest('.sidebar-nav a, .search .matching-post a');
      if (anchor) {
        setSidebarOpen(false);
      }
    });
  }

  function enhanceMarkdownContent(vm) {
    const section = document.querySelector('.markdown-section');
    if (!section) return;

    const routePath = (vm && vm.route && vm.route.path) || '/';
    const routeFile = (vm && vm.route && vm.route.file) || 'README.md';
    const isHome = routePath === '/' || routeFile === 'README.md';

    // 1. Active nav link in header
    document.querySelectorAll('.ucs-nav-link').forEach(function (link) {
      const prefix = link.getAttribute('data-route-prefix');
      if (!prefix) return;
      const active = prefix === '/' ? isHome : routePath.startsWith(prefix);
      link.classList.toggle('is-active', active);
    });

    // 2. Breadcrumb + reading time on doc pages
    const existingTopbar = section.querySelector('.ucs-doc-topbar');
    if (existingTopbar) existingTopbar.remove();

    if (!isHome) {
      const parts = routePath.replace(/^\/+/, '').split('/').filter(Boolean);
      const h1 = section.querySelector('h1');
      const titleText = h1 ? h1.textContent.trim() : parts[parts.length - 1] || '';
      const categorySlug = parts.length > 1 ? parts[0] : '';
      const categoryLabel = CATEGORY_LABELS[categorySlug] || categorySlug;

      const words = (section.textContent || '').trim().split(/\s+/).filter(Boolean).length;
      const minutes = Math.max(1, Math.round(words / 210));

      const topbar = document.createElement('div');
      topbar.className = 'ucs-doc-topbar';

      let crumbHtml = '<nav class="ucs-breadcrumb" aria-label="Đường dẫn trang"><a href="#/">Trang chủ</a>';
      if (categoryLabel) {
        crumbHtml +=
          '<span class="ucs-breadcrumb-sep" aria-hidden="true">/</span><span>' +
          categoryLabel +
          '</span>';
      }
      crumbHtml +=
        '<span class="ucs-breadcrumb-sep" aria-hidden="true">/</span><span class="ucs-breadcrumb-current">' +
        titleText.replace(/</g, '&lt;') +
        '</span></nav>';

      topbar.innerHTML =
        crumbHtml + '<span class="ucs-read-time">~' + minutes + ' phút đọc</span>';
      section.insertBefore(topbar, section.firstChild);
    }

    // 3. Wrap tables cleanly
    section.querySelectorAll('table').forEach(function (table) {
      if (table.parentElement && table.parentElement.classList.contains('ucs-table-wrap')) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'ucs-table-wrap';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });

    // 4. Semantic callout styling
    section.querySelectorAll('blockquote').forEach(function (bq) {
      const text = (bq.textContent || '').trim().toLowerCase();
      if (
        text.startsWith('cảnh báo') ||
        text.startsWith('tuyệt đối') ||
        text.startsWith('quan trọng')
      ) {
        bq.classList.add('callout-danger');
      } else if (text.startsWith('lưu ý') || text.startsWith('ghi chú')) {
        bq.classList.add('callout-warn');
      } else if (
        text.startsWith('mẹo') ||
        text.startsWith('tối ưu') ||
        text.startsWith('cập nhật unity 6')
      ) {
        bq.classList.add('callout-tip');
      }
    });

    // 5. Ensure every code block displays its language label
    section.querySelectorAll('pre').forEach(function (pre) {
      if (!pre.getAttribute('data-lang')) {
        pre.setAttribute('data-lang', 'text');
      }
    });

    // 6. Build right-side sticky TOC & collapsible sidebar
    buildPageToc(section, isHome);
    setupCollapsibleSidebar();
  }

  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook, vm) {
    hook.beforeEach(function (markdown) {
      const file = (vm && vm.route && vm.route.file) || 'README.md';
      const editUrl =
        'https://github.com/JunnDung/unity-cheat-sheet-vietnamese/blob/main/docs/' + file;
      const footer =
        '\n\n<div class="ucs-article-meta">' +
        '<a class="ucs-edit-link" href="' +
        editUrl +
        '" target="_blank" rel="noopener">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>' +
        'Chỉnh sửa trang này trên GitHub</a>' +
        '</div>\n';
      return markdown + footer;
    });

    hook.doneEach(function () {
      enhanceMarkdownContent(vm);
    });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeaderInteractions);
  } else {
    initHeaderInteractions();
  }
})();
