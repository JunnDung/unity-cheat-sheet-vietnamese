(function () {
  const THEME_STORAGE_KEY = 'ucs-theme';

  const CATEGORY_LABELS = {
    'unity-6': 'Unity 6 & Di trú',
    basics: 'Cơ bản',
    'movement-rotation': 'Di chuyển & Xoay',
    physics: 'Vật lý',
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
    if (window.innerWidth <= 900) {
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

    // Keyboard shortcuts: Ctrl/Cmd+K or / for Search, Esc to close sidebar
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        focusSearch();
        return;
      }
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement && document.activeElement.tagName) || '')
      ) {
        e.preventDefault();
        focusSearch();
        return;
      }
      if (e.key === 'Escape') {
        setSidebarOpen(false);
      }
    });

    // Scroll progress bar & back-to-top button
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

    // Close mobile sidebar after selecting a link
    document.addEventListener('click', function (e) {
      if (window.innerWidth > 900) return;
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

    // 1. Update active state in top navbar
    document.querySelectorAll('.ucs-nav-link').forEach(function (link) {
      const prefix = link.getAttribute('data-route-prefix');
      if (!prefix) return;
      const active = prefix === '/' ? isHome : routePath.startsWith(prefix);
      link.classList.toggle('is-active', active);
    });

    // 2. Inject Breadcrumb on non-home pages
    const existingBreadcrumb = section.querySelector('.ucs-breadcrumb');
    if (existingBreadcrumb) existingBreadcrumb.remove();

    if (!isHome) {
      const parts = routePath.replace(/^\/+/, '').split('/').filter(Boolean);
      const h1 = section.querySelector('h1');
      const titleText = h1 ? h1.textContent.trim() : parts[parts.length - 1] || '';
      const categorySlug = parts.length > 1 ? parts[0] : '';
      const categoryLabel = CATEGORY_LABELS[categorySlug] || categorySlug;

      const nav = document.createElement('nav');
      nav.className = 'ucs-breadcrumb';
      nav.setAttribute('aria-label', 'Đường dẫn trang');

      let html = '<a href="#/">Trang chủ</a>';
      if (categoryLabel) {
        html +=
          '<span class="ucs-breadcrumb-sep" aria-hidden="true">/</span>' +
          '<span>' +
          categoryLabel +
          '</span>';
      }
      html +=
        '<span class="ucs-breadcrumb-sep" aria-hidden="true">/</span>' +
        '<span class="ucs-breadcrumb-current">' +
        titleText.replace(/</g, '&lt;') +
        '</span>';
      nav.innerHTML = html;
      section.insertBefore(nav, section.firstChild);
    }

    // 3. Wrap tables for clean mobile horizontal scrolling
    section.querySelectorAll('table').forEach(function (table) {
      if (table.parentElement && table.parentElement.classList.contains('ucs-table-wrap')) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'ucs-table-wrap';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });

    // 4. Semantic callout styling on blockquotes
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

    // 5. Ensure code blocks always have a clean data-lang badge
    section.querySelectorAll('pre').forEach(function (pre) {
      if (!pre.getAttribute('data-lang')) {
        pre.setAttribute('data-lang', 'text');
      }
    });
  }

  // Register Docsify plugin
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
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>' +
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
