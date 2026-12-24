/* ==========================================================================
   HYPERDOC — APPLICATION SCRIPT
   Vanilla ES6+. No dependencies, no build step.
   --------------------------------------------------------------------------
   1. Small helpers + inline SVG icon library
   2. Hydrate page content from js/data.js
   3. Video player (YouTube / Vimeo / Google Drive / MP4 + placeholder)
   4. Hub cards (9 cards, 3 × 3 on desktop)
   5. Article + video modal templates
   6. Accessible modal system (focus trap, scroll lock, media stop)
   7. Header, mobile navigation, scroll reveal, active section
   ========================================================================== */

(() => {
  'use strict';

  const data = window.HYPERDOC_DATA;
  if (!data) {
    console.error('Hyperdoc: window.HYPERDOC_DATA is missing. Check that js/data.js loads before js/app.js.');
    return;
  }

  /* ========================================================================
     1. HELPERS + ICONS
  ======================================================================== */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const pad2 = (value) => String(value).padStart(2, '0');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const ESCAPE_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ESCAPE_MAP[character]);
  }

  const SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';

  const ICONS = {
    cv: `${SVG_OPEN}<path d="M7 3h7l4 4v14H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h4M9.5 12h5.5M9.5 15.5h5.5M9.5 19h3"/></svg>`,
    cover: `${SVG_OPEN}<rect x="3" y="6.5" width="18" height="14" rx="2"/><path d="m3.4 8.2 8.6 6.2 8.6-6.2"/><path d="M8 3.5h8"/></svg>`,
    job: `${SVG_OPEN}<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7M3 12.5h18M10 12.5v2h4v-2"/></svg>`,
    geiw: `${SVG_OPEN}<circle cx="11" cy="13" r="7.8"/><path d="M3.4 11h15.2M3.4 15h15.2M11 5.2c2.3 2.2 3.5 4.8 3.5 7.8s-1.2 5.6-3.5 7.8c-2.3-2.2-3.5-4.8-3.5-7.8S8.7 7.4 11 5.2Z"/><path d="M19.2 2.5v4.2M17.1 4.6h4.2"/></svg>`,
    network: `${SVG_OPEN}<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="18.5" r="2.4"/><circle cx="19" cy="18.5" r="2.4"/><path d="m10.9 7.2-4.7 9M13.1 7.2l4.7 9M7.4 18.5h9.2"/></svg>`,
    github: `${SVG_OPEN}<circle cx="6" cy="5" r="2.4"/><circle cx="6" cy="19" r="2.4"/><circle cx="18" cy="8" r="2.4"/><path d="M6 7.4v9.2M18 10.4c0 4.2-5.5 3.6-11.6 5.2"/></svg>`,
    linkedin: `${SVG_OPEN}<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10.5V17M7.5 7.3v.1M11.5 17v-3.8a2.4 2.4 0 0 1 4.8 0V17M11.5 10.5V17"/></svg>`,
    video: `${SVG_OPEN}<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.8" cy="10.4" r="2.1"/><path d="M5.8 16.2c.5-1.6 1.5-2.4 3-2.4s2.5.8 3 2.4M14.4 9.9l4.2 2.4-4.2 2.4V9.9Z"/></svg>`,
    pitch: `${SVG_OPEN}<path d="M4 10v4a1 1 0 0 0 1 1h2l3.5 4V5L7 9H5a1 1 0 0 0-1 1Z"/><path d="M14 8.2a5.2 5.2 0 0 1 0 7.6M17 5.5a9 9 0 0 1 0 13M7 15v3.5"/></svg>`,

    /* Extra icons used inside articles / pitch cards */
    target: `${SVG_OPEN}<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><path d="M12 1.6v2.8M12 19.6v2.8M1.6 12h2.8M19.6 12h2.8"/></svg>`,
    gift: `${SVG_OPEN}<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7M12 8v12.5"/><path d="M12 8C10.8 4.6 8.9 3.4 7.4 4.2 6 5 6.3 7 8.2 8H12ZM12 8c1.2-3.4 3.1-4.6 4.6-3.8 1.4.8 1.1 2.8-.8 3.8H12Z"/></svg>`,
    clock: `${SVG_OPEN}<circle cx="12" cy="12" r="8.5"/><path d="M12 7.4V12l3.1 1.9"/></svg>`,
    notebook: `${SVG_OPEN}<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v16H6.5A1.5 1.5 0 0 0 5 20.5v-16Z"/><path d="M5 20.5A1.5 1.5 0 0 0 6.5 22H19v-3M9 7.5h6M9 11h4"/></svg>`,
    problem: `${SVG_OPEN}<path d="M12 3.5 21.5 20h-19L12 3.5Z"/><path d="M12 9.5v4.6M12 17.2v.1"/></svg>`,
    solution: `${SVG_OPEN}<path d="M8.5 14.5a6 6 0 1 1 7 0c-.8.7-1.2 1.4-1.2 2.3h-4.6c0-.9-.4-1.6-1.2-2.3Z"/><path d="M9.8 19.5h4.4M10.6 22h2.8"/></svg>`,
    impact: `${SVG_OPEN}<path d="m3.5 16.5 5.5-5.5 3.5 3.5 7.5-7.5"/><path d="M15 7h5v5"/></svg>`,
    proof: `${SVG_OPEN}<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/></svg>`,
    ask: `${SVG_OPEN}<path d="M21 3 3 10.5l7 2.7L12.8 21 21 3Z"/><path d="m10 13.2 5.2-5.2"/></svg>`,
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.5 14.6 9.4 21.5 12l-6.9 2.6L12 21.5l-2.6-6.9L2.5 12l6.9-2.6L12 2.5Z"/></svg>',
    check: `${SVG_OPEN}<path d="m5.5 12.5 4.2 4.2 8.8-9.4"/></svg>`
  };

  const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'iframe',
    'video[controls]',
    'audio[controls]',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ');

  /* ========================================================================
     2. HYDRATE PAGE CONTENT FROM data.js
  ======================================================================== */
  function hydrateSite() {
    const person = data.person || {};

    const textBindings = {
      initials: person.initials,
      name: person.name,
      brandSub: person.brandSub,
      footerId: person.footerId,
      module: data.footer && data.footer.module,
      institution: data.footer && data.footer.institution
    };

    $$('[data-bind]').forEach((element) => {
      const key = element.dataset.bind;
      if (textBindings[key] != null) element.textContent = textBindings[key];
    });

    const setText = (selector, value) => {
      const element = $(selector);
      if (element && value != null) element.textContent = value;
    };

    setText('#heroFirstName', person.firstName);
    setText('#heroLastName', person.lastName);
    setText('#heroBio', person.about);
    setText('#portraitBadge', data.hero && data.hero.portraitBadge);

    const heroRole = $('#heroRole');
    if (heroRole && person.role) {
      heroRole.innerHTML = `${escapeHtml(person.role)} <span class="hero__role-sep" aria-hidden="true"><br></span> <span class="hero__role-focus">${escapeHtml(person.focus || '')}</span>`;
    }

    const statusText = $('#statusText');
    if (statusText && person.status) statusText.textContent = person.status;

    const profileImage = $('#profileImage');
    if (profileImage && person.profileImage) {
      if (person.profileImage.src) profileImage.src = person.profileImage.src;
      if (person.profileImage.alt) profileImage.alt = person.profileImage.alt;
      if (person.profileImage.width) profileImage.width = person.profileImage.width;
      if (person.profileImage.height) profileImage.height = person.profileImage.height;
    }

    const stats = $('#heroStats');
    if (stats && data.hero && Array.isArray(data.hero.stats)) {
      stats.innerHTML = data.hero.stats.map((stat) => `
        <div class="stat">
          <dt>${escapeHtml(stat.value)}</dt>
          <dd>${escapeHtml(stat.label)}</dd>
        </div>
      `).join('');
    }

    /* Document metadata follows the data file too */
    if (person.name) {
      document.title = `${person.name} — Hyperdoc | ENSETM`;
      const authorMeta = $('meta[name="author"]');
      if (authorMeta) authorMeta.setAttribute('content', person.name);
      const ogTitle = $('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', `${person.name} — Hyperdoc | ENSETM`);
    }

    /* Footer */
    const footerEmail = $('#footerEmail');
    if (footerEmail && person.email) {
      footerEmail.href = `mailto:${person.email}`;
      const label = footerEmail.querySelector('span');
      if (label) label.textContent = person.email;
    }

    const footerGithub = $('#footerGithub');
    if (footerGithub && person.github && person.github.url) footerGithub.href = person.github.url;

    const footerLinkedin = $('#footerLinkedin');
    if (footerLinkedin && person.linkedin && person.linkedin.url) footerLinkedin.href = person.linkedin.url;

    /* Front-page intro video + chapter strip */
    const introFrame = $('#introVideoFrame');
    if (introFrame) {
      introFrame.innerHTML = renderVideoPlayer(data.introVideo || {}, {
        variant: 'intro',
        title: (data.introVideo && data.introVideo.title) || 'Hyperdoc Overview'
      });
    }

    const chapters = $('#introChapters');
    if (chapters && data.introVideo && Array.isArray(data.introVideo.chapters)) {
      chapters.innerHTML = data.introVideo.chapters.map((chapter) => `
        <li class="chapter">
          <span class="chapter__time">${escapeHtml(chapter.time)}</span>
          <strong class="chapter__title">${escapeHtml(chapter.title)}</strong>
        </li>
      `).join('');
    }
  }

  /* ========================================================================
     3. VIDEO PLAYER
  ======================================================================== */
  function extractYouTubeId(raw) {
    const value = String(raw || '').trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(value)) return value;
    try {
      const parsed = new URL(value);
      const host = parsed.hostname.replace(/^www\./, '');
      if (host === 'youtu.be') return parsed.pathname.split('/').filter(Boolean)[0] || null;
      if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
        const fromQuery = parsed.searchParams.get('v');
        if (fromQuery) return fromQuery;
        const match = parsed.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
        if (match) return match[1];
      }
    } catch (error) {
      const match = value.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
      if (match) return match[1];
    }
    return null;
  }

  function extractVimeoId(raw) {
    const value = String(raw || '').trim();
    if (/^\d+$/.test(value)) return value;
    const match = value.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    return match ? match[1] : null;
  }

  function extractDriveId(raw) {
    const value = String(raw || '').trim();
    const pathMatch = value.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([A-Za-z0-9_-]+)/i);
    if (pathMatch) return pathMatch[1];
    const queryMatch = value.match(/[?&]id=([A-Za-z0-9_-]+)/i);
    return queryMatch ? queryMatch[1] : null;
  }

  function resolveVideoSource(video) {
    const raw = video && typeof video.url === 'string' ? video.url.trim() : '';
    if (!raw) return null;

    const provider = String(video.provider || 'auto').toLowerCase();
    const isFile = /\.(mp4|webm|ogv|ogg|mov)(?:[?#].*)?$/i.test(raw);

    if (provider === 'file') return { kind: 'video', src: raw };
    if (provider === 'auto' && isFile && !/youtu\.?be|youtube\.com|vimeo\.com|drive\.google\.com/i.test(raw)) {
      return { kind: 'video', src: raw };
    }

    if (provider === 'youtube' || (provider === 'auto' && /youtu\.?be|youtube\.com/i.test(raw))) {
      const id = extractYouTubeId(raw);
      return {
        kind: 'iframe',
        src: id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1` : raw
      };
    }

    if (provider === 'vimeo' || (provider === 'auto' && /vimeo\.com/i.test(raw))) {
      const id = extractVimeoId(raw);
      return {
        kind: 'iframe',
        src: id ? `https://player.vimeo.com/video/${id}?dnt=1` : raw
      };
    }

    if (provider === 'google-drive' || provider === 'drive' || (provider === 'auto' && /drive\.google\.com/i.test(raw))) {
      const id = extractDriveId(raw);
      return {
        kind: 'iframe',
        src: id ? `https://drive.google.com/file/d/${id}/preview` : raw
      };
    }

    if (isFile) return { kind: 'video', src: raw };
    return { kind: 'iframe', src: raw };
  }

  function guessVideoType(src) {
    if (/\.webm(?:[?#]|$)/i.test(src)) return 'video/webm';
    if (/\.og[gv](?:[?#]|$)/i.test(src)) return 'video/ogg';
    if (/\.mov(?:[?#]|$)/i.test(src)) return 'video/quicktime';
    return 'video/mp4';
  }

  function renderVideoPlayer(video, options = {}) {
    const variant = options.variant || 'intro';
    const title = options.title || video.title || 'Video';
    const source = resolveVideoSource(video);

    if (source) {
      if (source.kind === 'video') {
        return `
          <div class="video-player video-player--${escapeHtml(variant)} is-live">
            <video controls playsinline preload="metadata" aria-label="${escapeHtml(title)}"${video.poster ? ` poster="${escapeHtml(video.poster)}"` : ''}>
              <source src="${escapeHtml(source.src)}" type="${guessVideoType(source.src)}">
              Your browser does not support embedded video.
              <a href="${escapeHtml(source.src)}" target="_blank" rel="noopener noreferrer">Open the video file</a>.
            </video>
          </div>`;
      }

      return `
        <div class="video-player video-player--${escapeHtml(variant)} is-live">
          <iframe
            src="${escapeHtml(source.src)}"
            title="${escapeHtml(title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>`;
    }

    /* Designed fallback shown until a video URL is pasted into data.js */
    const watermark = video.watermark || '';
    return `
      <div class="video-player video-player--${escapeHtml(variant)} is-placeholder"
           role="img"
           aria-label="${escapeHtml(title)} — video placeholder. ${escapeHtml(video.placeholderTitle || 'Add a video link in js/data.js.')}">
        <span class="video-player__watermark" aria-hidden="true">${escapeHtml(watermark)}</span>
        <span class="video-player__orb" aria-hidden="true"></span>
        <div class="video-player__hud video-player__hud--top" aria-hidden="true">
          <span class="vp-label"><i class="vp-rec"></i>${escapeHtml(video.label || 'Video')}</span>
          <span class="vp-duration">${escapeHtml(video.duration || '')}</span>
        </div>
        <div class="video-player__center">
          <span class="vp-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false"><path d="M8.2 5.2v13.6L19 12 8.2 5.2Z" fill="currentColor"/></svg>
          </span>
          <p class="vp-eyebrow">${escapeHtml(video.placeholderKicker || 'Video slot ready')}</p>
          <p class="vp-title">${escapeHtml(video.placeholderTitle || title)}</p>
          <p class="vp-hint">${escapeHtml(video.placeholderText || '')}</p>
        </div>
        <div class="video-player__hud video-player__hud--bottom" aria-hidden="true">
          <div class="vp-progress"><span></span></div>
          <div class="vp-meta">
            <span>${escapeHtml(video.placeholderMeta || 'YouTube · Vimeo · Drive · MP4')}</span>
            <span class="vp-file">${escapeHtml(video.placeholderFile || 'js/data.js')}</span>
          </div>
        </div>
      </div>`;
  }

  /* ========================================================================
     4. TICKER + HUB CARDS
  ======================================================================== */
  function renderTicker() {
    const track = $('#tickerTrack');
    if (!track) return;

    const items = Array.isArray(data.ticker) ? data.ticker : [];
    if (!items.length) return;

    const sequence = items.map((item) => `
      <span class="ticker__item">${escapeHtml(item)}</span>
      <span class="ticker__star" aria-hidden="true">✦</span>
    `).join('');

    /* Each group repeats twice so it stays wider than ultrawide screens. */
    const group = (hidden) => `<div class="ticker__group"${hidden ? ' aria-hidden="true"' : ''}>${sequence}${sequence}</div>`;
    track.innerHTML = group(false) + group(true);
  }

  function renderCards() {
    const grid = $('#hubGrid');
    if (!grid || !Array.isArray(data.cards)) return;

    grid.innerHTML = data.cards.map((card, index) => {
      const isExternal = card.kind === 'external';
      const accent = `accent-${card.accent || 'yellow'}`;
      const icon = ICONS[card.icon] || ICONS.cv;
      const delay = `${(index % 3) * 70}ms`;
      const tagName = isExternal ? 'a' : 'button';
      const actionType = isExternal ? 'external' : (card.action === '☰' ? 'article' : 'video');
      const actionAttributes = isExternal
        ? `href="${escapeHtml(card.href || '#')}" target="_blank" rel="noopener noreferrer"`
        : `type="button" data-modal="${escapeHtml(card.modal || '')}" aria-haspopup="dialog"`;
      const ariaLabel = `${card.number} — ${card.title}: ${card.tag}. ${card.cta}. ${card.actionLabel}.`;

      return `
        <${tagName} class="hub-card ${accent}"
          ${actionAttributes}
          data-number="${escapeHtml(card.number)}"
          data-action="${actionType}"
          data-reveal
          style="--reveal-delay:${delay}"
          aria-label="${escapeHtml(ariaLabel)}">
          <span class="hub-card__top">
            <span class="hub-card__num">${escapeHtml(card.number)}</span>
            <span class="hub-card__action" aria-hidden="true">${escapeHtml(card.action)}</span>
          </span>
          <span class="hub-card__main">
            <span class="hub-card__icon">${icon}</span>
            <span class="hub-card__copy">
              <span class="hub-card__kicker">${escapeHtml(card.category)}</span>
              <span class="hub-card__title">${escapeHtml(card.title)}</span>
              <span class="hub-card__tag">${escapeHtml(card.tag)}</span>
            </span>
          </span>
          <span class="hub-card__foot">
            <span class="hub-card__cta">${escapeHtml(card.cta)} <span class="hub-card__cta-arrow" aria-hidden="true">→</span></span>
            <span class="hub-card__meta">${escapeHtml(card.meta)}</span>
          </span>
        </${tagName}>`;
    }).join('');
  }

  /* ========================================================================
     5. MODAL TEMPLATES
  ======================================================================== */
  function renderArticleBlock(block) {
    if (!block || !block.type) return '';

    switch (block.type) {
      case 'lead':
        return `<p class="article__lead">${block.html}</p>`;

      case 'heading': {
        const eyebrow = block.eyebrow ? `<span class="article__eyebrow">${escapeHtml(block.eyebrow)}</span>` : '';
        return `<h3 class="article__heading">${eyebrow}${escapeHtml(block.text)}</h3>`;
      }

      case 'paragraph':
        return `<p class="article__p">${block.html}</p>`;

      case 'list': {
        const items = (block.items || []).map((item) => `<li>${item}</li>`).join('');
        return `<ul class="article__list">${items}</ul>`;
      }

      case 'callout':
        return `
          <aside class="geiw-callout" aria-label="${escapeHtml(block.title || 'Callout')}">
            <span class="geiw-callout__label">${escapeHtml(block.label || 'Callout')}</span>
            <h4 class="geiw-callout__title">${escapeHtml(block.title || '')}</h4>
            <p class="geiw-callout__text">${block.html || escapeHtml(block.text || '')}</p>
          </aside>`;

      case 'video': {
        const source = block.src || '';
        const caption = block.caption
          ? `<figcaption><span class="figcaption__bar" aria-hidden="true"></span><span>${escapeHtml(block.caption)}</span></figcaption>`
          : '';
        return `
          <figure class="geiw-video">
            <div class="geiw-video__frame">
              <video class="geiw-video__player" controls playsinline preload="metadata" hidden src="${escapeHtml(source)}">
                Your browser does not support embedded video.
              </video>
              <div class="geiw-video__placeholder" role="img" aria-label="Video placeholder — Add ${escapeHtml(source)}">
                <span class="geiw-video__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false"><path d="M8.2 5.2v13.6L19 12 8.2 5.2Z" fill="currentColor"/></svg>
                </span>
                <p class="geiw-video__eyebrow">Video slot ready</p>
                <p class="geiw-video__title">Video Placeholder — Add <code>${escapeHtml(source)}</code></p>
              </div>
            </div>
            ${caption}
          </figure>`;
      }

      case 'rules': {
        const items = (block.items || []).map((item, index) => `
          <li class="network-rule">
            <span class="network-rule__num" aria-hidden="true">${pad2(index + 1)}</span>
            <div class="network-rule__body">
              <h4>${escapeHtml(item.title || '')}</h4>
              <p>${escapeHtml(item.text || '')}</p>
            </div>
          </li>`).join('');
        return `<ol class="network-rules">${items}</ol>`;
      }

      case 'cta': {
        const actions = (block.actions || []).map((action) => {
          const external = action.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          const primary = action.primary ? ' network-cta__btn--primary' : '';
          return `<a class="network-cta__btn${primary}" href="${escapeHtml(action.href || '#')}"${external}>${escapeHtml(action.label || '')}</a>`;
        }).join('');
        return `
          <aside class="network-cta" aria-label="${escapeHtml(block.title || "Let's Connect")}">
            <h3 class="network-cta__title">${escapeHtml(block.title || "Let's Connect")}</h3>
            <p class="network-cta__text">${escapeHtml(block.text || '')}</p>
            <div class="network-cta__actions">${actions}</div>
          </aside>`;
      }

      case 'takeaways': {
        const items = (block.items || []).map((item) => `
          <li>
            <span class="takeaways__check" aria-hidden="true">${ICONS.check}</span>
            <span>${item}</span>
          </li>`).join('');
        return `
          <aside class="takeaways" aria-label="${escapeHtml(block.title || 'Key takeaways')}">
            <div class="takeaways__head">
              <span class="takeaways__icon" aria-hidden="true">${ICONS.star}</span>
              <div>
                <span class="takeaways__eyebrow">${escapeHtml(block.eyebrow || 'Remember this')}</span>
                <h4 class="takeaways__title">${escapeHtml(block.title || 'Key takeaways')}</h4>
              </div>
            </div>
            <ul class="takeaways__list">${items}</ul>
          </aside>`;
      }

      case 'feature': {
        const points = (block.points || []).map((point) => `
          <div class="feature-point">
            <span class="feature-point__num">${escapeHtml(point.label)}</span>
            <h4>${escapeHtml(point.title)}</h4>
            <p>${escapeHtml(point.text)}</p>
          </div>`).join('');
        return `
          <section class="feature-panel">
            <div class="feature-panel__head">
              <span class="feature-panel__eyebrow">${escapeHtml(block.eyebrow || 'Deep dive')}</span>
              <h3 class="feature-panel__title">${escapeHtml(block.title)}</h3>
              <p class="feature-panel__intro">${escapeHtml(block.intro)}</p>
            </div>
            <div class="feature-panel__points">${points}</div>
            ${block.note ? `<p class="feature-panel__note"><span aria-hidden="true">→</span><span>${escapeHtml(block.note)}</span></p>` : ''}
          </section>`;
      }

      case 'highlights': {
        const cards = (block.items || []).map((item, index) => `
          <article class="highlight-card">
            <div class="highlight-card__top">
              <span class="highlight-card__num">${pad2(index + 1)}</span>
              <span class="highlight-card__icon">${ICONS[item.icon] || ICONS.target}</span>
            </div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.text)}</p>
          </article>`).join('');
        return `<div class="highlight-grid">${cards}</div>`;
      }

      case 'script': {
        const lines = (block.lines || []).map((line, index) => `
          <p class="script-card__line">
            <span class="script-card__num" aria-hidden="true">${pad2(index + 1)}</span>
            <span>${escapeHtml(line)}</span>
          </p>`).join('');
        return `
          <div class="script-card">
            <div class="script-card__bar">
              <span class="script-card__dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="script-card__eyebrow">${escapeHtml(block.eyebrow || 'Template')}</span>
            </div>
            <div class="script-card__body">
              <h4 class="script-card__title">${escapeHtml(block.title)}</h4>
              <div class="script-card__lines">${lines}</div>
              ${block.footer ? `<p class="script-card__footer"><span aria-hidden="true">✦</span><span>${escapeHtml(block.footer)}</span></p>` : ''}
            </div>
          </div>`;
      }

      case 'quote':
        return `
          <figure class="article__quote">
            <span class="article__quote-mark" aria-hidden="true">“</span>
            <blockquote><p>${escapeHtml(block.text)}</p></blockquote>
            ${block.cite ? `<figcaption>— ${escapeHtml(block.cite)}</figcaption>` : ''}
          </figure>`;

      case 'gallery': {
        const items = (block.items || []).map((item, index) => {
          const hasPlaceholder = Boolean(item.placeholder);
          const onerror = hasPlaceholder ? ` onerror="this.parentElement.classList.add('is-fallback')"` : '';
          const placeholder = hasPlaceholder ? `
              <div class="gallery__placeholder" aria-hidden="true">
                <img src="${escapeHtml(item.placeholder)}" alt="" width="800" height="600" loading="lazy" decoding="async">
                <span class="gallery__placeholder-path">${escapeHtml(item.filename || item.src)}</span>
              </div>` : '';
          return `
          <figure class="gallery__item">
            <div class="gallery__img">
              <img class="gallery__photo" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || '')}" width="800" height="600" loading="lazy" decoding="async"${onerror}>
              ${placeholder}
              <span class="gallery__index" aria-hidden="true">${pad2(index + 1)}</span>
            </div>
            <figcaption><span class="gallery__caption-bar" aria-hidden="true"></span><span>${escapeHtml(item.caption || '')}</span></figcaption>
          </figure>`;
        }).join('');
        return `
          <section class="gallery" aria-label="${escapeHtml(block.title || 'Photo gallery')}">
            <div class="gallery__head">
              <h3 class="gallery__title">${escapeHtml(block.title || 'Gallery')}</h3>
              ${block.intro ? `<p class="gallery__intro">${escapeHtml(block.intro)}</p>` : ''}
            </div>
            <div class="gallery__grid">${items}</div>
          </section>`;
      }

      default:
        return '';
    }
  }

  function renderArticle(article) {
    const hero = article.hero || {};
    const blocks = (article.blocks || []).map(renderArticleBlock).join('');
    const stats = Array.isArray(article.stats) && article.stats.length ? `
          <ul class="geiw-stats" aria-label="Competition highlights">
            ${article.stats.map((stat) => `
              <li class="geiw-stat">
                <span class="geiw-stat__value">${escapeHtml(stat.value || '')}</span>
                <span class="geiw-stat__label">${escapeHtml(stat.label || '')}</span>
              </li>`).join('')}
          </ul>` : '';

    return `
      <article class="article">
        <header class="article__header">
          <div class="article__meta">
            <span class="pill pill--yellow">${escapeHtml(article.badge || 'Article')}</span>
            <span class="meta-item">${escapeHtml(article.readTime || '')}</span>
            <span class="meta-dot" aria-hidden="true"></span>
            <span class="meta-item">${escapeHtml(article.date || '')}</span>
          </div>
          <h2 class="article__title" id="modal-title">${escapeHtml(article.title || '')}</h2>
          <p class="article__deck">${escapeHtml(article.deck || '')}</p>${stats}
        </header>

        ${hero.src ? `
          <figure class="article__hero">
            <img src="${escapeHtml(hero.src)}" alt="${escapeHtml(hero.alt || '')}" width="1200" height="675" decoding="async">
            ${hero.caption ? `<figcaption><span class="figcaption__bar" aria-hidden="true"></span><span>${escapeHtml(hero.caption)}</span></figcaption>` : ''}
          </figure>` : ''}

        <div class="article__body">${blocks}</div>

        <footer class="article__signoff">
          <span class="article__signoff-mark" aria-hidden="true">${escapeHtml((data.person && data.person.initials) || 'AR')}</span>
          <div class="article__signoff-text">
            <strong>${escapeHtml(article.author || (data.person && data.person.name) || '')}</strong>
            <span>${escapeHtml((data.person && data.person.role) || '')} · ENSETM</span>
          </div>
          <span class="article__signoff-tag">Hyperdoc · ${escapeHtml(article.badge || 'Article')}</span>
        </footer>
      </article>`;
  }

  function renderVideoHeader(modalData) {
    return `
      <header class="feature-head">
        <div class="article__meta">
          <span class="pill pill--yellow">${escapeHtml(modalData.badge || 'Video')}</span>
          <span class="meta-item">${escapeHtml(modalData.duration || '')}</span>
        </div>
        <h2 class="feature-head__title" id="modal-title">${escapeHtml(modalData.title || '')}</h2>
        <p class="feature-head__deck">${escapeHtml(modalData.deck || '')}</p>
      </header>`;
  }

  function renderProTip(tip) {
    if (!tip) return '';
    return `
      <div class="pro-tip">
        <span class="pro-tip__label">Pro tip</span>
        <p>${escapeHtml(tip)}</p>
      </div>`;
  }

  function renderVideoChecklist(modalData) {
    const items = (modalData.checklist || []).map((item, index) => `
      <li class="checklist__item">
        <div class="checklist__top">
          <span class="checklist__num">${pad2(index + 1)}</span>
          <span class="checklist__tick" aria-hidden="true">${ICONS.check}</span>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.text)}</p>
      </li>`).join('');

    return `
      <article class="video-feature">
        ${renderVideoHeader(modalData)}
        <div class="video-slots">
          ${renderVideoPlayer(modalData.video || {}, { variant: 'modal', title: modalData.videoLabel || modalData.title })}
        </div>

        <div class="feature-section-head">
          <h3>${escapeHtml(modalData.checklistTitle || 'Checklist')}</h3>
          <span>${escapeHtml(modalData.checklistMeta || '')}</span>
        </div>
        <ol class="checklist">${items}</ol>
        ${renderProTip(modalData.tip)}
      </article>`;
  }

  function renderPitch(modalData) {
    const steps = Array.isArray(modalData.steps) ? modalData.steps : [];
    const totalShare = steps.reduce((sum, step) => sum + (Number(step.share) || 0), 0) || 100;

    const stepCards = steps.map((step, index) => `
      <li class="pitch-step">
        <div class="pitch-step__top">
          <span class="pitch-step__num">${pad2(index + 1)}</span>
          <span class="pitch-step__time">${escapeHtml(step.time || '')}</span>
        </div>
        <span class="pitch-step__icon">${ICONS[step.icon] || ICONS.solution}</span>
        <span class="pitch-step__tag">${escapeHtml(step.tag || '')}</span>
        <h4>${escapeHtml(step.title || '')}</h4>
        <p>${escapeHtml(step.text || '')}</p>
        <span class="pitch-step__cue">${escapeHtml(step.cue || '')}</span>
      </li>`).join('');

    const timingSegments = steps.map((step) => {
      const share = ((Number(step.share) || 0) / totalShare) * 100;
      return `<span class="pitch-timing__seg" style="width:${share.toFixed(2)}%"><i>${escapeHtml(step.time || '')}</i></span>`;
    }).join('');

    const timingLegend = steps.map((step, index) => `
      <span class="pitch-timing__key pitch-timing__key--${(index % 5) + 1}">
        <i aria-hidden="true"></i>${escapeHtml(step.title || '')}
      </span>`).join('');

    const cues = (modalData.cues || []).map((cue, index) => `
      <div class="pitch-cue">
        <span class="pitch-cue__num">${pad2(index + 1)}</span>
        <div>
          <h4>${escapeHtml(cue.title || '')}</h4>
          <p>${escapeHtml(cue.text || '')}</p>
        </div>
      </div>`).join('');

    return `
      <article class="video-feature">
        ${renderVideoHeader(modalData)}
        <div class="video-slots">
          ${renderVideoPlayer(modalData.video || {}, { variant: 'modal', title: modalData.videoLabel || modalData.title })}
        </div>

        <div class="feature-section-head">
          <h3>${escapeHtml(modalData.breakdownTitle || 'Pitch structure')}</h3>
          <span>${escapeHtml(modalData.breakdownMeta || '')}</span>
        </div>
        <ol class="pitch-flow">${stepCards}</ol>

        <div class="pitch-timing">
          <div class="pitch-timing__head">
            <span>${escapeHtml(modalData.timingTitle || 'Suggested timing')}</span>
            <span>${escapeHtml(modalData.timingNote || '')}</span>
          </div>
          <div class="pitch-timing__bar" aria-hidden="true">${timingSegments}</div>
          <div class="pitch-timing__legend" aria-hidden="true">${timingLegend}</div>
        </div>

        <div class="pitch-cues">${cues}</div>
        ${renderProTip(modalData.tip)}
      </article>`;
  }

  function renderVideoOnly(modalData) {
    const video = modalData.video || {};
    const hasUrl = typeof video.url === 'string' && video.url.trim() !== '';
    const localSrc = typeof video.localSrc === 'string' ? video.localSrc.trim() : '';
    const source = hasUrl ? resolveVideoSource(video) : null;
    const title = modalData.title || 'Video';
    const placeholderText = video.placeholderText
      || `Video Placeholder — Add ${localSrc || 'your video file'} or embed URL in js/data.js`;

    const placeholder = `
      <div class="video-only__placeholder" role="img" aria-label="${escapeHtml(placeholderText)}">
        <span class="video-only__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false"><path d="M8.2 5.2v13.6L19 12 8.2 5.2Z" fill="currentColor"/></svg>
        </span>
        <p class="video-only__placeholder-text">${escapeHtml(placeholderText)}</p>
      </div>`;

    if (source && source.kind === 'iframe') {
      return `
        <div class="video-only">
          <div class="video-only__frame">
            <iframe
              src="${escapeHtml(source.src)}"
              title="${escapeHtml(title)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
              referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>
        </div>`;
    }

    if (source && source.kind === 'video') {
      return `
        <div class="video-only">
          <div class="video-only__frame is-ready">
            <video class="video-only__player" controls playsinline preload="metadata" src="${escapeHtml(source.src)}" aria-label="${escapeHtml(title)}">
              Your browser does not support embedded video.
            </video>
          </div>
        </div>`;
    }

    if (localSrc) {
      return `
        <div class="video-only">
          <div class="video-only__frame">
            <video class="video-only__player" controls playsinline preload="metadata" hidden src="${escapeHtml(localSrc)}" aria-label="${escapeHtml(title)}">
              Your browser does not support embedded video.
            </video>
            ${placeholder}
          </div>
        </div>`;
    }

    return `
      <div class="video-only">
        <div class="video-only__frame">
          ${placeholder}
        </div>
      </div>`;
  }

  function renderModalContent(modalData) {
    switch (modalData.template) {
      case 'article':
        return renderArticle(modalData);
      case 'video-only':
        return renderVideoOnly(modalData);
      case 'video-checklist':
        return renderVideoChecklist(modalData);
      case 'video-pitch':
        return renderPitch(modalData);
      default:
        return `<p class="modal-fallback">This Hyperdoc entry is not configured yet.</p>`;
    }
  }

  /* ========================================================================
     6. ACCESSIBLE MODAL SYSTEM
  ======================================================================== */
  const modal = $('#modal');
  const modalDialog = $('#modalDialog');
  const modalKicker = $('#modalKicker');
  const modalContent = $('#modalContent');
  const modalScroll = $('#modalScroll');
  const modalCloseButton = modal ? $('.modal__close', modal) : null;
  const pageRegions = $$('.site-header, #main, .site-footer, .skip-link');
  const CLOSE_DELAY = 200;

  let activeModalId = null;
  let lastFocusedElement = null;
  let closeTimer = null;

  function setBackgroundInert(inert) {
    pageRegions.forEach((region) => {
      if (!region) return;
      region.inert = inert;
    });
  }

  function getModalFocusable() {
    if (!modalDialog) return [];
    return $$(FOCUSABLE_SELECTOR, modalDialog).filter((element) => {
      if (element.hasAttribute('disabled')) return false;
      if (element.getAttribute('aria-hidden') === 'true') return false;
      return element.getClientRects().length > 0;
    });
  }

  /**
   * Shows the GEIW podium clip only when its file exists; otherwise keeps
   * the styled dashed placeholder card visible (zero broken-media chrome).
   */
  function setupGeiwVideo() {
    if (!modalContent) return;

    $$('.geiw-video__player', modalContent).forEach((video) => {
      const frame = video.closest('.geiw-video__frame');
      if (!frame) return;

      const reveal = () => {
        video.hidden = false;
        frame.classList.add('is-ready');
      };
      const fallback = () => {
        video.hidden = true;
        frame.classList.remove('is-ready');
      };

      video.addEventListener('loadedmetadata', reveal);
      video.addEventListener('loadeddata', reveal);
      video.addEventListener('error', fallback);

      if (video.error) fallback();
      else if (video.readyState >= 1) reveal();
    });
  }

  /**
   * Shows the local video-only file when it exists; otherwise keeps the
   * dashed placeholder visible inside the 16:9 frame.
   */
  function setupVideoOnlyModal() {
    if (!modalContent) return;

    $$('.video-only__player', modalContent).forEach((video) => {
      const frame = video.closest('.video-only__frame');
      if (!frame) return;

      const reveal = () => {
        video.hidden = false;
        frame.classList.add('is-ready');
      };
      const fallback = () => {
        video.hidden = true;
        frame.classList.remove('is-ready');
      };

      video.addEventListener('loadedmetadata', reveal);
      video.addEventListener('loadeddata', reveal);
      video.addEventListener('error', fallback);

      if (video.error) fallback();
      else if (video.readyState >= 1) reveal();
    });
  }

  /**
   * Stops every video/audio source inside the modal BEFORE it is removed.
   * This is what guarantees no sound keeps playing after close.
   */
  function stopModalMedia() {
    if (!modalContent) return;

    $$('video, audio', modalContent).forEach((media) => {
      try { media.pause(); } catch (error) { /* noop */ }
      try { media.currentTime = 0; } catch (error) { /* noop */ }
      media.removeAttribute('src');
      $$('source', media).forEach((source) => source.remove());
      try { media.load(); } catch (error) { /* noop */ }
    });

    $$('iframe', modalContent).forEach((frame) => {
      try { frame.src = 'about:blank'; } catch (error) { /* noop */ }
    });
  }

  function openModal(id) {
    const modalData = data.modals && data.modals[id];
    if (!modalData || !modal || !modalDialog || !modalContent) return;

    window.clearTimeout(closeTimer);
    setMobileMenu(false);

    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    activeModalId = id;

    const isVideoOnly = modalData.template === 'video-only';
    modalDialog.classList.toggle('modal__dialog--article', modalData.template === 'article');
    modalDialog.classList.toggle('modal__dialog--video', !isVideoOnly && modalData.template !== 'article');
    modalDialog.classList.toggle('modal__dialog--video-only', isVideoOnly);
    if (modalKicker) {
      if (isVideoOnly) {
        modalKicker.classList.add('modal__kicker--video');
        modalKicker.innerHTML = `<span class="video-modal__pill">${escapeHtml(modalData.duration || '')}</span><span class="video-modal__title" id="modal-title">${escapeHtml(modalData.title || '')}</span>`;
      } else {
        modalKicker.classList.remove('modal__kicker--video');
        modalKicker.textContent = modalData.kicker || 'Hyperdoc';
      }
    }

    modalContent.innerHTML = renderModalContent(modalData);
    setupGeiwVideo();
    setupVideoOnlyModal();
    modal.hidden = false;
    if (modalScroll) modalScroll.scrollTop = 0;

    setBackgroundInert(true);
    document.documentElement.classList.add('modal-open');

    window.requestAnimationFrame(() => {
      if (activeModalId === id) modal.classList.add('is-open');
    });

    window.setTimeout(() => {
      if (activeModalId === id && modalCloseButton) modalCloseButton.focus({ preventScroll: true });
    }, 40);
  }

  function closeModal() {
    if (!activeModalId || !modal || modal.hidden) return;

    /* 1. Stop media immediately so audio never lingers in the background. */
    stopModalMedia();

    /* 2. Animate out + restore the page underneath. */
    modal.classList.remove('is-open');
    document.documentElement.classList.remove('modal-open');
    setBackgroundInert(false);
    activeModalId = null;

    const focusTarget = lastFocusedElement;
    lastFocusedElement = null;
    if (focusTarget && document.contains(focusTarget)) {
      focusTarget.focus({ preventScroll: true });
    }

    /* 3. Clear content after the fade so embedded frames are fully gone. */
    const finishClose = () => {
      modal.hidden = true;
      modalContent.innerHTML = '';
      modalDialog.classList.remove('modal__dialog--article', 'modal__dialog--video', 'modal__dialog--video-only');
      if (modalKicker) {
        modalKicker.classList.remove('modal__kicker--video');
        modalKicker.textContent = 'Hyperdoc';
      }
    };

    window.clearTimeout(closeTimer);
    if (reducedMotion.matches) {
      finishClose();
    } else {
      closeTimer = window.setTimeout(finishClose, CLOSE_DELAY);
    }
  }

  function trapModalFocus(event) {
    if (event.key !== 'Tab' || !activeModalId) return;

    const focusable = getModalFocusable();
    if (!focusable.length) {
      event.preventDefault();
      modalDialog.focus({ preventScroll: true });
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const current = document.activeElement;
    const isInside = modalDialog.contains(current);

    if (event.shiftKey) {
      if (!isInside || current === first) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      }
    } else if (!isInside || current === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  function setupModalEvents() {
    if (!modal) return;

    document.addEventListener('click', (event) => {
      const closeTrigger = event.target.closest('[data-modal-close]');
      if (closeTrigger && activeModalId) {
        event.preventDefault();
        closeModal();
        return;
      }

      const opener = event.target.closest('[data-modal]');
      if (opener) {
        event.preventDefault();
        openModal(opener.dataset.modal);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (activeModalId) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeModal();
          return;
        }
        trapModalFocus(event);
      }
    });
  }

  /* ========================================================================
     7. HEADER, MOBILE NAV, SCROLL REVEAL, ACTIVE SECTION
  ======================================================================== */
  function setupScrollUI() {
    const header = $('.site-header');
    const progress = $('#scrollProgress');
    if (!header) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      header.classList.toggle('is-scrolled', scrollTop > 16);

      if (progress) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
        progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  }

  function setMobileMenu(open) {
    const header = $('.site-header');
    const toggle = $('#navToggle');
    if (!header || !toggle) return;

    header.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  function setupMobileMenu() {
    const header = $('.site-header');
    const toggle = $('#navToggle');
    const menu = $('#nav-menu');
    if (!header || !toggle || !menu) return;

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setMobileMenu(!header.classList.contains('is-menu-open'));
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMobileMenu(false);
    });

    document.addEventListener('click', (event) => {
      if (header.classList.contains('is-menu-open') && !header.contains(event.target)) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('is-menu-open') && !activeModalId) {
        setMobileMenu(false);
        toggle.focus({ preventScroll: true });
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) setMobileMenu(false);
    });
  }

  function setupReveals() {
    const elements = $$('[data-reveal]');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, revealObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -36px 0px'
    });

    elements.forEach((element) => observer.observe(element));
  }

  function setupActiveNav() {
    const links = $$('[data-nav-link]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const linkBySection = new Map();
    links.forEach((link) => {
      const id = (link.getAttribute('href') || '').replace(/^#/, '');
      if (id) linkBySection.set(id, link);
    });

    const sections = Array.from(linkBySection.keys())
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const setActive = (id) => {
      links.forEach((link) => {
        const isActive = link === linkBySection.get(id);
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length) setActive(visible[0].target.id);
    }, {
      rootMargin: '-32% 0px -52% 0px',
      threshold: [0, 0.1, 0.5]
    });

    sections.forEach((section) => observer.observe(section));
  }

  /* ========================================================================
     INIT
  ======================================================================== */
  function init() {
    hydrateSite();
    renderTicker();
    renderCards();
    setupReveals();
    setupModalEvents();
    setupScrollUI();
    setupMobileMenu();
    setupActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
