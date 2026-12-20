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
    'hero.title': 'The ultimate suite for PC gaming',
    'hero.lead': 'Arcada brings the games from all your platforms, launchers and emulators into one library. Completely free and with no ads.',
    'cta.download': 'Download for Windows',
    'cta.meta': 'Windows 10 and 11, 64-bit',
    'stores.title': 'One library, every game',
    'stores.p1': 'Connect your accounts and Arcada takes care of the rest.',
    'stores.list': 'Steam, Epic Games, GOG, Xbox and PC Game Pass, Ubisoft Connect, EA app, Battle.net, Riot, Rockstar, Emulators.',
    'stores.p2': 'Install games straight from Arcada and leave the launchers aside.',
    'alt.library': 'Arcada’s Library, with the game covers in a grid',
    'game.title': 'A page for every game',
    'game.p': 'Description, achievements, HowLongToBeat integration, DLCs, reviews, guides and news. Integration with IGDB, SteamGridDB and the LaunchBox Games Database.',
    'alt.game': 'A game page, with hours played, achievements and the description',
    'themes.title': 'Make it your own',
    'themes.p': 'Arcada comes with 9 different themes and 11 styles that you can mix freely, giving you 99 different ways to enjoy the app the way you like.',
    'themes.tabs': 'Themes',
    'trio.title': 'News, releases and prices',
    'trio.news.t': 'News',
    'trio.news.p': 'The latest news, updates and reviews from the world of video games, technology and entertainment.',
    'trio.releases.t': 'Releases',
    'trio.releases.p': 'A calendar of upcoming releases, with your wishlist and limited-time free games highlighted.',
    'trio.shop.t': 'Store',
    'trio.shop.p': 'Search and compare game prices.',
    'alt.news': 'The News page',
    'alt.releases': 'The Releases calendar',
    'alt.shop': 'The Store, with prices from several stores side by side',
    'tv.title': 'TV mode',
    'tv.p': 'Put the keyboard and mouse away, pick up the controller and relax. Full screen, with navigation built for a controller and the sofa.',
    'alt.tv': 'TV mode, with controller buttons along the bottom',
    'more.title': 'More Arcada features',
    'more.time.t': 'Counts your time',
    'more.time.p': 'In every session and every game, your play time is counted and added to the statistics.',
    'more.order.t': 'Organise it your way',
    'more.order.p': 'Favourites, collections, game progress, notes and hidden games, with filters and search.',
    'more.free.t': 'Free-to-play games and demos',
    'more.free.p': 'Find demos and free-to-play games you don’t have in your library yet and add them straight from Arcada.',
    'more.lang.t': 'Seven languages',
    'more.lang.p': 'Portuguese, English, Spanish, French, German, Simplified Chinese and Japanese.',
    'privacy.title': 'Safe and private',
    'privacy.p1': 'Arcada doesn’t collect information about you: there’s no Arcada account, no ads and no usage statistics.',
    'privacy.p2': 'Your library, sessions, settings and images are stored locally on your computer.',
    'privacy.p3': 'Backups let you take Arcada’s data to another computer: they’re your own files, and nothing is shared online.',
    'alt.stats': 'Statistics, with hours per week and play days over the last year',
    'dl.title': 'Download Arcada',
    'dl.alpha': 'Arcada is still an alpha: it’s being tested and changes quickly.',
    'dl.smartscreen': 'The installer isn’t digitally signed yet, so Windows may show “Windows protected your PC”. Click More info and then Run anyway.',
    'dl.updates': 'Once installed, it updates itself.',
    'dl.all': 'All versions on GitHub',
    'foot.trademarks': 'Arcada isn’t affiliated with any of the stores. Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot and Rockstar are trademarks of their respective owners.',
    'foot.art': 'Game covers and images belong to their respective owners.',
  };

  // as chaves cujo texto leva HTML (do próprio site, nunca de fora)
  const HTML_KEYS = new Set([]);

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
    document.title = lang === 'en' ? 'Arcada — the ultimate suite for PC gaming' : PT.__title;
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
    const src = `img/home-${id}.jpg`;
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

  // ------------------------------------------------------------------ as capturas largas
  // (20/12) as capturas são da janela maximizada: num ecrã largo ficam largas, e aí a imagem fica com a largura toda
  // (o texto passa para cima dela). A forma vem das medidas do <img> (o publicar-site põe lá as da imagem) ou, sem
  // elas, da própria imagem quando acaba de carregar.
  const WIDE = 2.05;
  function markWide(img) {
    const fig = img.closest('figure');
    if (!fig) return;
    const w = img.naturalWidth || Number(img.getAttribute('width')) || 0;
    const h = img.naturalHeight || Number(img.getAttribute('height')) || 0;
    fig.classList.toggle('wide', !!(w && h && w / h >= WIDE));
  }
  function watchShots() {
    for (const img of document.querySelectorAll('figure img')) {
      markWide(img);
      img.addEventListener('load', () => markWide(img));
    }
  }

  // ------------------------------------------------------------------ arranque
  function start() {
    remember();
    watchShots();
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
