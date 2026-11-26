// ====================================================================
// The Public Affairs (TPA) - Main Application Logic
// ====================================================================
(function() {
  const C = window.TPA_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  
  // Initialize Supabase Client
  let sb = null;
  try {
    if (window.supabase && C.SUPABASE_URL && C.SUPABASE_KEY) {
      sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY);
    }
  } catch (err) {
    console.warn('[TPA] Supabase client init warning:', err);
  }

  // Date Formatter
  const fmt = d => {
    try {
      return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return d;
    }
  };

  const getTodayDateString = () => {
    return new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  window.TPA = { C, sb, $, $$, esc, fmt };

  // SVG Icons
  const I = {
    sun: '<svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'
  };

  // Navigation Items
  const mainNav = [
    ['/', 'Home'],
    ['/about', 'About Us'],
    ['/team', 'Team'],
    ['/blog', 'Blog'],
    ['/news', 'TPA News'],
    ['/press-release', 'Press Release']
  ];

  const moreNav = [
    ['/expertise', 'Our Expertise'],
    ['/write-for-us', 'Write for Us'],
    ['/membership', 'Membership'],
    ['/career', 'Career'],
    ['/help', 'Help'],
    ['/admin', 'Admin Portal']
  ];

  // Route normalization
  const currentPath = (location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/');
  const renderNavLink = ([href, title]) => {
    const isCurrent = (href === currentPath) || (href === '/' && (location.pathname === '/' || location.pathname === '/index.html'));
    return `<a href="${href}" class="${isCurrent ? 'on' : ''}">${title}</a>`;
  };

  // Render Topbar & Site Header
  const headerMount = $('#site-header');
  if (headerMount) {
    headerMount.outerHTML = `
      <div class="topbar">
        <div class="wrap topbar-in">
          <div class="topbar-meta">
            <span>ðŸ“… ${getTodayDateString()}</span>
            <span>ðŸ“ New Delhi â€¢ National Edition</span>
            <span class="topbar-badge">Independent & Unbiased</span>
          </div>
          <div class="topbar-links">
            <a href="mailto:${C.EMAIL}">âœ‰ï¸ ${C.EMAIL}</a>
            <a href="/write-for-us">Editorial Pitch</a>
            <a href="/admin">Admin Sign-in</a>
          </div>
        </div>
      </div>

      <header class="hdr" role="banner">
        <div class="wrap masthead-in">
          <a class="brand-pagc" href="/" aria-label="PAGC â€” Public Affairs and Governance Council">
            <img src="/assets/img/pagc-logo.jpg" alt="PAGC - Public Affairs and Governance Council">
          </a>

          <a class="brand-tpa" href="/" aria-label="${C.SITE_NAME} Home">
            <img src="/assets/img/tpa-logo.jpg" alt="The Public Affairs â€” Governance â€¢ Policy â€¢ Public Interest">
          </a>

          <div class="hdr-act">
            <button class="icon-btn" id="theme" aria-label="Toggle light or dark theme" title="Toggle Theme">
              ${I.sun}${I.moon}
            </button>
            <a class="btn btn-sm" href="/write-for-us" style="background:#c9a84c;color:#0c1e36;font-weight:700;border:none">Write for Us</a>
            <button class="icon-btn" id="burger" aria-label="Toggle menu" aria-expanded="false">
              ${I.menu}
            </button>
          </div>
        </div>

        <div class="hdr-nav-bar">
          <div class="wrap">
            <nav class="nav" id="nav" aria-label="Main Navigation">
              <div class="dd">
                <button type="button" aria-haspopup="true">Pages â–¾</button>
                <div class="dd-menu">
                  ${mainNav.map(renderNavLink).join('')}
                </div>
              </div>
              ${moreNav.map(renderNavLink).join('')}
            </nav>
          </div>
        </div>
      </header>
    `;
  }

  // Render Footer
  const footerMount = $('#site-footer');
  if (footerMount) {
    footerMount.outerHTML = `
      <footer class="ftr" role="contentinfo">
        <div class="wrap">
          <div class="ftr-grid">
            <div>
              <div class="ftr-logos">
                <a href="/" aria-label="PAGC â€” Public Affairs and Governance Council">
                  <img src="/assets/img/pagc-logo.jpg" alt="PAGC - Public Affairs and Governance Council">
                </a>
                <a href="/" aria-label="${C.SITE_NAME}">
                  <img src="/assets/img/tpa-logo.jpg" alt="The Public Affairs">
                </a>
              </div>
              <p>We are an independent, national-oriented media and public affairs organisation committed to strengthening the exchange of information, ideas and perspectives across Indiaâ€™s political, governmental, legal, economic and business landscape.</p>
              <p style="margin-top:10px;font-size:0.86rem;opacity:0.85">Editorial Desk: <a href="mailto:${C.EMAIL}" style="color:var(--accent);text-decoration:underline">${C.EMAIL}</a></p>
            </div>

            <div>
              <h4>Editorial & Coverage</h4>
              <ul>
                ${mainNav.slice(1).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}
                <li><a href="/expertise">Our Expertise</a></li>
              </ul>
            </div>

            <div>
              <h4>Get Involved</h4>
              <ul>
                <li><a href="/write-for-us">Write for Us (Contributor Guide)</a></li>
                <li><a href="/press-release">Publish a Press Release</a></li>
                <li><a href="/membership">Membership & Fellowship</a></li>
                <li><a href="/career">Careers & Internships</a></li>
                <li><a href="/help">Help & Grievance Redressal</a></li>
                <li><a href="/admin">Editorial Admin Portal</a></li>
              </ul>
            </div>

            <div class="ftr-newsletter">
              <h4>The National Brief</h4>
              <p>Critical policy, governance, law and economic developments delivered directly to your inbox every week.</p>
              <form class="nl" data-type="newsletter">
                <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off">
                <input type="email" name="email" required placeholder="Enter your email" aria-label="Email address">
                <button class="btn btn-sm btn-accent" type="submit">Subscribe</button>
              </form>
              <div class="form-msg" style="margin-top:10px"></div>
            </div>
          </div>

          <div class="ftr-bot">
            <div>Â© ${new Date().getFullYear()} The Public Affairs. All rights reserved. Registered National Media Platform.</div>
            <div>
              <a href="/about">About</a> â€¢ 
              <a href="/write-for-us">Editorial Guidelines</a> â€¢ 
              <a href="/help">Contact & Support</a> â€¢ 
              <a href="/admin">Staff Login</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // Interactive Theme & Mobile Menu Listeners
  document.addEventListener('click', e => {
    // Theme Switcher
    if (e.target.closest('#theme')) {
      const current = document.documentElement.dataset.theme;
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('tpa-theme', next);
    }

    // Mobile Hamburger
    const burger = e.target.closest('#burger');
    if (burger) {
      const nav = $('#nav');
      if (nav) {
        const isOpen = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(isOpen));
      }
    }
  });

  // Local Storage Helper for Submissions
  function saveSubmissionLocally(row) {
    try {
      const existing = JSON.parse(localStorage.getItem('tpa_local_submissions') || '[]');
      existing.unshift(row);
      localStorage.setItem('tpa_local_submissions', JSON.stringify(existing.slice(0, 100)));
    } catch (e) {
      console.warn('[TPA] LocalStorage write error:', e);
    }
  }

  // Word count listeners for textareas
  $$('textarea[name="message"]').forEach(ta => {
    const parent = ta.closest('label') || ta.parentElement;
    let countEl = parent.querySelector('.word-count-bar');
    if (!countEl) {
      countEl = document.createElement('div');
      countEl.className = 'word-count-bar';
      countEl.textContent = '0 words';
      parent.appendChild(countEl);
    }

    const updateWords = () => {
      const text = ta.value.trim();
      const count = text ? text.split(/\s+/).filter(Boolean).length : 0;
      countEl.textContent = `${count} word${count === 1 ? '' : 's'}${count >= 800 ? ' (Standard length reached)' : ''}`;
    };

    ta.addEventListener('input', updateWords);
    updateWords();
  });

  // Form Submission Handler (Dual Supabase + Local Resilience)
  const coreFields = ['name', 'email', 'phone', 'organisation', 'subject', 'message', 'link'];
  
  document.addEventListener('submit', async e => {
    const form = e.target.closest('form[data-type]');
    if (!form) return;
    
    e.preventDefault();
    const msg = form.parentElement.querySelector('.form-msg') || form.querySelector('.form-msg');
    const submitBtn = form.querySelector('[type="submit"]');
    
    // Honeypot anti-spam check
    const fd = Object.fromEntries(new FormData(form));
    if (fd.website) return;
    delete fd.website;

    const row = {
      id: 'sub-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      type: form.dataset.type,
      extra: {},
      status: 'new',
      created_at: new Date().toISOString()
    };

    for (const [k, v] of Object.entries(fd)) {
      const val = String(v).trim();
      if (!val) continue;
      if (coreFields.includes(k)) {
        row[k] = val;
      } else {
        row.extra[k] = val;
      }
    }

    if (!row.subject && row.extra.category) {
      row.subject = row.extra.category;
    }

    const showMsg = (statusClass, text) => {
      if (!msg) return;
      msg.className = 'form-msg ' + statusClass;
      msg.innerHTML = text;
    };

    // Save locally immediately to guarantee no submission is lost
    saveSubmissionLocally(row);

    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Transmittingâ€¦';
    }

    let supabaseSaved = false;
    if (sb) {
      try {
        const { error } = await sb.from('submissions').insert({
          type: row.type,
          name: row.name || null,
          email: row.email,
          phone: row.phone || null,
          organisation: row.organisation || null,
          subject: row.subject || null,
          message: row.message || null,
          link: row.link || null,
          extra: row.extra || {},
          status: 'new'
        });
        if (!error) {
          supabaseSaved = true;
        } else {
          console.warn('[TPA] Supabase insert warning (schema may need setup):', error);
        }
      } catch (err) {
        console.warn('[TPA] Supabase request error:', err);
      }
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }

    form.reset();

    // Contextual success messages
    if (row.type === 'newsletter') {
      showMsg('ok', 'âœ“ You have subscribed to The Public Affairs weekly briefing. Thank you!');
    } else if (row.type === 'article') {
      showMsg('ok', `<strong>âœ“ Article Submitted for Editorial Review</strong><br>Thank you, ${esc(row.name || 'contributor')}. Your draft has been recorded in our editorial queue. Our editorial desk will evaluate your piece within <strong>48 to 72 hours</strong> and reply to <strong>${esc(row.email)}</strong>.<br><small>Direct queries: <a href="mailto:${C.EMAIL}">${C.EMAIL}</a></small>`);
    } else if (row.type === 'press_release') {
      showMsg('ok', `<strong>âœ“ Press Release Received</strong><br>Your announcement has been forwarded to our newsroom wire team for verification and scheduling. We will contact you at <strong>${esc(row.email)}</strong> shortly.`);
    } else if (row.type === 'membership') {
      showMsg('ok', `<strong>âœ“ Membership Application Received</strong><br>Our community desk will review your details and issue your contributor credentials.`);
    } else if (row.type === 'career') {
      showMsg('ok', `<strong>âœ“ Application Received</strong><br>Our recruitment and editorial team will review your application and portfolio.`);
    } else {
      showMsg('ok', 'âœ“ Submission received! Our team will respond to your registered email shortly.');
    }
  });

  // Editorial DEMO & Default Articles
  const DEMO_POSTS = [
    {
      id: 'demo-1',
      category: 'news',
      title: 'Parliament and Policy: Navigating Institutional Reforms in an Interconnected Economy',
      excerpt: 'How recent legislative measures and regulatory frameworks are reshaping public governance and judicial accountability across India.',
      author: 'Editorial Desk',
      read_time: '5 min read',
      created_at: '2026-11-20',
      body: 'In an increasingly interconnected world, communication is not simply about being heard; it is about being understood. A policy deserves clarity, a public initiative deserves visibility, an institution deserves credible representation, and an important issue deserves informed discussion.\n\nAs Parliament deliberates on transformative regulatory frameworks, the requirement for balanced and accurate reporting is paramount. Independent journalism bridges the gap between state intention and citizen understanding, ensuring democratic accountability.'
    },
    {
      id: 'demo-2',
      category: 'blog',
      title: 'How to Publish Your Article on The Public Affairs: Contributor Guidelines',
      excerpt: 'A comprehensive step-by-step guide for scholars, advocates, and policy analysts pitching original, research-backed commentary.',
      author: 'Managing Editor',
      read_time: '4 min read',
      created_at: '2026-11-18',
      body: 'The Public Affairs invites original articles, opinion pieces, blog posts, and thoughtful contributions from writers and professionals.\n\nOur editorial criteria:\n1. Originality: Submissions must be original and not published elsewhere.\n2. Analytical Rigor: Op-eds must present balanced, evidence-based arguments.\n3. Word Count: 800 to 1,500 words is the recommended sweet spot.\n4. Author Byline: Every published article features an author bio and institutional affiliation.\n\nSubmit directly via our Write for Us portal or email your proposal to editor@thepublicaffairs.com.'
    },
    {
      id: 'demo-3',
      category: 'press',
      title: 'Press Release: The Strategic Value of Verified Media Distribution',
      excerpt: 'Why verified official written statements remain the bedrock of corporate credibility and journalistic sourcing.',
      author: 'PR & Communications Desk',
      read_time: '3 min read',
      created_at: '2026-11-15',
      body: 'A press release is an official written statement issued by an organisation, company, government body, or public figure to share news, announcements, achievements, events, or important developments with the media and the public.\n\nBenefits of a Press Release:\nIt builds credibility, increases public visibility, strengthens brand reputation, improves SEO, attracts media coverage, and reaches a wider audience.'
    },
    {
      id: 'demo-4',
      category: 'news',
      title: 'Judicial Scrutiny and Public Interest: Balancing Constitutional Rights and State Power',
      excerpt: 'A critical review of recent Supreme Court and High Court pronouncements on administrative law and personal liberties.',
      author: 'Legal Affairs Correspondent',
      read_time: '6 min read',
      created_at: '2026-11-12',
      body: 'Courts continue to act as the primary constitutional bulwark ensuring that public authorities exercise statutory power with proportionality and fairness. The Public Affairs provides continuing coverage of landmark judgments and jurisprudence.'
    },
    {
      id: 'demo-5',
      category: 'blog',
      title: 'Strategic Public Relations in the Age of Algorithmic Information',
      excerpt: 'Why institutional visibility requires credible substance rather than sensational noise.',
      author: 'Strategic Communications Lead',
      read_time: '4 min read',
      created_at: '2026-11-08',
      body: 'Public affairs requires aligning executive leadership, strategic messaging, and search discoverability. When institutions communicate with transparency, they build enduring reputational capital.'
    }
  ];

  // Fetch Posts from Supabase or Fallback
  async function fetchPosts(category, limit) {
    let posts = [];
    if (sb) {
      try {
        let q = sb.from('posts').select('*').eq('published', true).order('created_at', { ascending: false });
        if (category && category !== 'all') {
          q = q.eq('category', category);
        }
        if (limit) {
          q = q.limit(limit);
        }
        const { data, error } = await q;
        if (!error && data && data.length > 0) {
          posts = data;
        }
      } catch (err) {
        console.warn('[TPA] Posts query error:', err);
      }
    }

    if (!posts.length) {
      posts = DEMO_POSTS.filter(p => !category || category === 'all' || p.category === category);
      if (limit) posts = posts.slice(0, limit);
    }
    return posts;
  }

  const categoryLabels = {
    blog: 'Opinion & Blog',
    news: 'TPA News',
    press: 'Press Release'
  };

  const renderPostCard = post => `
    <a class="card" href="/post?id=${encodeURIComponent(post.id)}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <span class="tag tag-${post.category}">${categoryLabels[post.category] || 'Article'}</span>
        <small style="color:var(--muted)">${post.read_time || '4 min read'}</small>
      </div>
      <h3>${esc(post.title)}</h3>
      <p>${esc(post.excerpt || '')}</p>
      <div class="card-footer">
        <span>By ${esc(post.author || 'Editorial Desk')}</span>
        <span>${fmt(post.created_at)}</span>
      </div>
    </a>
  `;

  const renderCompactItem = post => `
    <a href="/post?id=${encodeURIComponent(post.id)}">
      <h5>${esc(post.title)}</h5>
      <div class="meta">${categoryLabels[post.category] || 'News'} â€¢ ${fmt(post.created_at)}</div>
    </a>
  `;

  // Render post containers
  $$('[data-posts]').forEach(async el => {
    const category = el.dataset.posts;
    const limit = +el.dataset.limit || null;
    const isCompact = el.dataset.compact === '1';

    try {
      const posts = await fetchPosts(category, limit);
      if (posts.length) {
        el.innerHTML = posts.map(isCompact ? renderCompactItem : renderPostCard).join('');
      } else {
        el.innerHTML = '<div class="empty-state">No articles published in this section yet.</div>';
      }
    } catch (e) {
      el.innerHTML = '<div class="empty-state">Unable to load articles at this time.</div>';
    }
  });

  // Single Post Viewer (/post.html?id=...)
  const postViewContainer = $('#post-view');
  if (postViewContainer) {
    (async () => {
      const id = new URLSearchParams(location.search).get('id');
      let post = DEMO_POSTS.find(p => p.id === id);

      if (!post && sb && id) {
        try {
          const { data } = await sb.from('posts').select('*').eq('id', id).maybeSingle();
          if (data) post = data;
        } catch (e) {}
      }

      if (!post) {
        postViewContainer.innerHTML = `
          <div class="empty-state">
            <h2>Article Not Found</h2>
            <p style="margin:16px 0">The article you requested could not be located or may have been updated.</p>
            <a class="btn btn-accent" href="/blog">Browse Blog</a>
            <a class="btn btn-ghost" href="/news" style="margin-left:10px">TPA News</a>
          </div>
        `;
        return;
      }

      document.title = `${post.title} | ${C.SITE_NAME}`;

      const paragraphs = String(post.body || post.excerpt || '')
        .split(/\n\s*\n/)
        .map(p => `<p>${esc(p)}</p>`)
        .join('');

      postViewContainer.innerHTML = `
        <div class="article-header">
          <span class="tag tag-${post.category}">${categoryLabels[post.category] || 'Article'}</span>
          <h1>${esc(post.title)}</h1>
          <div class="article-meta">
            <span>By <strong>${esc(post.author || 'Editorial Desk')}</strong></span>
            <span>â€¢</span>
            <span>Published on ${fmt(post.created_at)}</span>
            <span>â€¢</span>
            <span>${post.read_time || '4 min read'}</span>
          </div>
        </div>
        <div class="article-body prose" style="margin-top:32px">
          ${paragraphs}
        </div>
        <div style="margin-top:48px;padding-top:24px;border-top:1.5px solid var(--line);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px">
          <a class="btn btn-ghost" href="/news">â† Back to News</a>
          <a class="btn btn-accent" href="/write-for-us">Submit Your Commentary</a>
        </div>
      `;
    })();
  }

  // Scroll Reveal Animations
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    $$('.reveal').forEach(el => observer.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }
})();

