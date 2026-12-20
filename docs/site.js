// Site do Arcada: a língua (português ou inglês), os temas e o botão de descarregar (a última versão do GitHub).
(() => {
  'use strict';

  const EN = {
    'skip': 'Skip to content',
    'navLabel': 'Sections',
    'nav.features': 'Features',
    'nav.themes': 'Themes',
    'nav.privacy': 'Privacy',
    'nav.download': 'Download',
    'langLabel': 'Language',
    'hero.title': 'All your PC games under one arcade.',
    'hero.lead': 'Arcada brings the games from Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot, your emulators and the ones with no store into one library. It launches them, counts the time you play and lets you organise everything your way.',
    'cta.download': 'Download for Windows',
    'cta.meta': 'Windows 10 and 11, 64-bit',
    'hero.arcade': 'Some of Arcada’s themes',
    'alt.original': 'The Original theme: the sidebar and the featured game',
    'alt.selecao': 'The Seleção theme, like an arcade cabinet',
    'alt.vitrine': 'The Vitrine theme, with covers on display',
    'alt.mosaico': 'The Mosaico theme, a light board of tiles',
    'alt.foco': 'The Foco theme, one game at a time',
    'alt.cinema': 'The Cinema theme, full screen',
    'alt.prateleiras': 'The Prateleiras theme, with a rotating spotlight',
    'stores.title': 'One library for every store',
    'stores.p1': 'It finds the games installed on this PC without asking you to sign in. Connect your accounts and the games you own but haven’t installed show up too. A game you have in several stores appears only once.',
    'stores.list': 'Steam, Epic Games, GOG, Xbox and PC Game Pass, Ubisoft Connect, EA app, Battle.net, Riot, Rockstar, emulators and the folders where you keep games without a store.',
    'stores.p2': 'It installs games without opening the stores, as far as each one allows, and shows downloads with their progress, speed and time left.',
    'alt.library': 'Arcada’s Library, with the game covers in a grid',
    'game.title': 'A page for every game',
    'game.p': 'Description, genres and dates, Steam and Xbox achievements (rare ones highlighted, secret ones hidden until you unlock them), HowLongToBeat times, DLCs, critic scores, guides and news. The art arrives on its own, and games without art get a cover made by Arcada.',
    'alt.game': 'A game page, with hours played, achievements and the description',
    'themes.title': 'Nine themes, eleven styles',
    'themes.p': 'The theme changes where the navigation sits and what the Home page looks like. The style changes the colours, the typefaces and the animations. Any theme works with any style, in dark, OLED, light or following Windows.',
    'themes.tabs': 'Themes',
    'trio.title': 'News, releases and prices',
    'trio.news.t': 'News',
    'trio.news.p': 'Gaming sites from your country and from around the world, read inside Arcada with just the article.',
    'trio.releases.t': 'Releases',
    'trio.releases.p': 'A calendar of what’s coming out, with your wishlist highlighted and free games on the days they’re available.',
    'trio.shop.t': 'Store',
    'trio.shop.p': 'Search for a game and compare prices across stores. Buying opens the store’s own page.',
    'alt.news': 'The News page',
    'alt.releases': 'The Releases calendar',
    'alt.shop': 'The Store, with prices from several stores side by side',
    'tv.title': 'TV mode, for the sofa',
    'tv.p': 'Full screen and a controller: Xbox, PlayStation and others that Windows recognises. There are nine modes, one for each theme, and all of them work with any style.',
    'alt.tv': 'TV mode, with controller buttons along the bottom',
    'more.title': 'More things Arcada does',
    'more.time.t': 'Counts your time',
    'more.time.p': 'Every session, even in games without a store, and the statistics: hours per week, play days over the last year, most played.',
    'more.order.t': 'Organise it your way',
    'more.order.p': 'Favourites, collections, status (to play, playing, finished), rating, notes and hidden games, with filters and search.',
    'more.quick.t': 'Quick launch',
    'more.quick.p': 'Ctrl+K, type part of the name and press Enter.',
    'more.free.t': 'Free games',
    'more.free.p': 'The Free tab shows the free-to-play games and demos from Steam and GOG that you don’t have yet.',
    'more.win.t': 'At home in Windows',
    'more.win.p': 'Desktop shortcuts, recent games in the taskbar, an icon in the notification area and starting with Windows.',
    'more.lang.t': 'Seven languages',
    'more.lang.p': 'European Portuguese, English, Spanish, French, German, Simplified Chinese and Japanese.',
    'more.update.t': 'Updates itself',
    'more.update.p': 'It looks for new versions when you open Arcada and installs them when you quit, never with a game running.',
    'more.report.t': 'Report problems',
    'more.report.p': 'In Settings, write what happened, add captures (of an Arcada page, another window or the whole screen) and send.',
    'privacy.title': 'Your data stays on your PC',
    'privacy.p1': 'Your library, sessions, settings and images live in <code>%APPDATA%\\Arcada</code>. There’s no Arcada account and no ads.',
    'privacy.p2': 'Arcada doesn’t store passwords: to connect an account, you sign in on the store’s own page.',
    'privacy.p3': 'A problem report only leaves when you press Send, and before that you can see the log that goes with it, already without keys, e-mails or the name of your Windows folder.',
    'alt.stats': 'Statistics, with hours per week and play days over the last year',
    'dl.title': 'Download Arcada',
    'dl.alpha': 'Arcada is still an alpha: it’s being tested and changes quickly.',
    'dl.smartscreen': 'The installer isn’t digitally signed yet, so Windows may show “Windows protected your PC”. Click More info and then Run anyway.',
    'dl.updates': 'Once installed, it updates itself.',
    'dl.all': 'All versions on GitHub',
    'foot.trademarks': 'Arcada isn’t affiliated with any of the stores. Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot and Rockstar are trademarks of their respective owners.',
    'foot.shots': 'The images come from Arcada’s preview, with made-up games.',
    'foot.fonts': 'Typefaces: Big Shoulders Display and Onest (SIL Open Font License).',
  };
  // as chaves cujo texto leva HTML (do próprio site, nunca de fora)
  const HTML_KEYS = new Set(['privacy.p1']);

  const THEMES = {
    original: { name: 'Original', pt: 'A barra ao lado e a página Início com o jogo em destaque, os jogados há pouco e os favoritos.', en: 'The sidebar and a Home page with the featured game, recently played and favourites.' },
    selecao: { name: 'Seleção', pt: 'Seleção: a máquina de arcada, com o letreiro, a grelha de jogos e os botões.', en: 'Seleção: the arcade cabinet, with the marquee, the grid of games and the buttons.' },
    consola: { name: 'Consola', pt: 'Consola: o painel de sala, com uma fila de capas e o jogo escolhido em grande.', en: 'Consola: the living-room dashboard, with a row of covers and the chosen game large.' },
    cinema: { name: 'Cinema', pt: 'Cinema: o jogo em ecrã inteiro, com a fila de capas por baixo.', en: 'Cinema: the game full screen, with the row of covers below.' },
    classica: { name: 'Clássica', pt: 'Clássica: três painéis, com a lista dos jogos, o jogo escolhido e os pormenores.', en: 'Clássica: three panels, with the list of games, the chosen game and its details.' },
    prateleiras: { name: 'Prateleiras', pt: 'Prateleiras: o destaque que roda e as prateleiras de capas.', en: 'Prateleiras: a rotating spotlight and shelves of covers.' },
    mosaico: { name: 'Mosaico', pt: 'Mosaico: o painel de blocos, que arrumas como quiseres.', en: 'Mosaico: a board of tiles that you arrange as you like.' },
    vitrine: { name: 'Vitrine', pt: 'Vitrine: a montra de capas, com o jogo escolhido ao centro.', en: 'Vitrine: a showcase of covers, with the chosen game in the middle.' },
    foco: { name: 'Foco', pt: 'Foco: um jogo de cada vez, em grande.', en: 'Foco: one game at a time, large.' },
  };

  const root = document.documentElement;
  const PT = {};
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } },
  };
  let lang = 'pt';
  let release = null;
  let theme = 'original';

  // ------------------------------------------------------------------ a língua
  function remember() {
    // o texto em português é o que vem na página: fica guardado para voltar a ele
    for (const el of document.querySelectorAll('[data-i18n]')) PT[el.dataset.i18n] = el.innerHTML;
    for (const el of document.querySelectorAll('[data-i18n-alt]')) PT[`alt:${el.dataset.i18nAlt}`] = el.getAttribute('alt');
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) PT[`aria:${el.dataset.i18nAriaLabel}`] = el.getAttribute('aria-label');
    PT.__title = document.title;
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'pt';
    root.lang = lang === 'en' ? 'en' : 'pt-PT';
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const k = el.dataset.i18n;
      const v = lang === 'en' ? EN[k] : PT[k];
      if (v == null) continue;
      if (lang === 'pt' || HTML_KEYS.has(k)) el.innerHTML = v; else el.textContent = v;
    }
    for (const el of document.querySelectorAll('[data-i18n-alt]')) {
      const k = el.dataset.i18nAlt;
      const v = lang === 'en' ? EN[k] : PT[`alt:${k}`];
      if (v != null) el.setAttribute('alt', v);
    }
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) {
      const k = el.dataset.i18nAriaLabel;
      const v = lang === 'en' ? EN[k] : PT[`aria:${k}`];
      if (v != null) el.setAttribute('aria-label', v);
    }
    document.title = lang === 'en' ? 'Arcada — all your PC games under one arcade' : PT.__title;
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    showTheme(theme, false);
    showRelease();
  }

  // ------------------------------------------------------------------ os temas
  function showTheme(id, animate = true) {
    const t = THEMES[id];
    if (!t) return;
    theme = id;
    const stage = document.querySelector('.stage');
    const img = document.querySelector('[data-theme-img]');
    const cap = document.querySelector('[data-theme-cap]');
    for (const b of document.querySelectorAll('[data-theme]')) {
      const on = b.dataset.theme === id;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    }
    if (cap) cap.textContent = t[lang];
    if (!img) return;
    const alt = lang === 'en' ? `The Home page of the ${t.name} theme` : `A página Início do tema ${t.name}`;
    const src = `img/home-${id}.webp`;
    if (img.getAttribute('src') === src) { img.alt = alt; return; }
    if (animate && stage) stage.classList.add('swap');
    const next = new Image();
    next.onload = next.onerror = () => {
      img.src = src;
      img.alt = alt;
      if (stage) requestAnimationFrame(() => stage.classList.remove('swap'));
    };
    next.src = src;
  }

  function wireThemes() {
    const tabs = [...document.querySelectorAll('[data-theme]')];
    for (const b of tabs) b.addEventListener('click', () => showTheme(b.dataset.theme));
    const list = document.querySelector('.tabs');
    if (!list) return;
    list.addEventListener('keydown', (e) => {
      const i = tabs.findIndex((b) => b.dataset.theme === theme);
      let j = -1;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault();
      showTheme(tabs[j].dataset.theme);
      tabs[j].focus();
    });
  }

  // ------------------------------------------------------------------ descarregar
  /** O repositório das versões: o que o publicar-site.bat escreveu na página, ou o do endereço (dono.github.io/repo). */
  function repoOf() {
    const d = root.dataset.repo || '';
    if (/^[\w.-]+\/[\w.-]+$/.test(d)) return d;
    const h = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname);
    const seg = location.pathname.split('/').filter(Boolean)[0];
    return h && seg ? `${h[1]}/${seg}` : null;
  }

  const channelOf = (v) => {
    const m = /^(\d+)\.(\d+)\./.exec(v || '');
    if (!m) return 'alpha';
    if (Number(m[1]) >= 1) return 'stable';
    return Number(m[2]) >= 1 ? 'beta' : 'alpha';
  };
  const CHANNEL = { pt: { alpha: 'alfa', beta: 'beta', stable: 'estável' }, en: { alpha: 'alpha', beta: 'beta', stable: 'stable' } };

  function showRelease() {
    const repo = repoOf();
    const all = repo ? `https://github.com/${repo}/releases` : null;
    for (const a of document.querySelectorAll('[data-releases]')) { if (all) a.href = all; else a.hidden = true; }
    const r = release;
    for (const a of document.querySelectorAll('[data-download]')) {
      if (r && r.url) a.href = r.url;
      else if (all) a.href = all;
    }
    for (const el of document.querySelectorAll('[data-version]')) {
      if (!r) continue;
      const ch = CHANNEL[lang][channelOf(r.version)];
      el.textContent = lang === 'en'
        ? `Version ${r.version} (${ch})${r.mb ? `, ${r.mb} MB` : ''}, for Windows 10 and 11, 64-bit`
        : `Versão ${r.version} (${ch})${r.mb ? `, ${r.mb} MB` : ''}, para Windows 10 e 11 de 64 bits`;
    }
  }

  async function loadRelease() {
    const repo = repoOf();
    if (!repo) return;
    const key = `arcada-site-release:${repo}`;
    try {
      const c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && Date.now() - c.at < 10 * 60 * 1000) { release = c.r; showRelease(); return; }
    } catch { /* sem cache */ }
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=10`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      const list = await res.json();
      const rel = (Array.isArray(list) ? list : []).find((x) => x && !x.draft && (x.assets || []).some((a) => /^Arcada-Setup-.+\.exe$/i.test(a.name)));
      if (!rel) return;
      const asset = rel.assets.find((a) => /^Arcada-Setup-.+\.exe$/i.test(a.name));
      release = { version: String(rel.tag_name || '').replace(/^v/i, ''), url: asset.browser_download_url, mb: Math.round((asset.size || 0) / 1048576) };
      try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), r: release })); } catch { /* sem cache */ }
      showRelease();
    } catch { /* fica a ligação para a página das versões */ }
  }

  // ------------------------------------------------------------------ arranque
  function start() {
    remember();
    for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => { store.set('arcada-site-lang', b.dataset.lang); setLang(b.dataset.lang); });
    wireThemes();
    const saved = store.get('arcada-site-lang');
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'pt';
    setLang(saved || (/^pt\b/i.test(nav) ? 'pt' : 'en'));
    loadRelease();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
