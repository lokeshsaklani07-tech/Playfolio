/**
 * ============================================================================
 * PLAYFOLIO — COMPLETE SPA ENGINE (Views · Carousel · Audio · Right Sidebar)
 * Pure Vanilla JS — No build tools required.
 * All content driven entirely from window.PLAYFOLIO_DATA (data.js).
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.PLAYFOLIO_DATA;
  if (!DATA) { console.error("PLAYFOLIO_DATA missing — ensure data.js loads before app.js."); return; }

  /* ------------------------------------------------------------------
     STORAGE HELPERS
  ------------------------------------------------------------------ */
  const loadSet  = (k) => { try { return new Set(JSON.parse(localStorage.getItem(k) || "[]")); } catch { return new Set(); } };
  const saveSet  = (k, s) => { try { localStorage.setItem(k, JSON.stringify([...s])); } catch {} };
  const loadNum  = (k, d) => { try { const v = parseFloat(localStorage.getItem(k)); return isFinite(v) ? v : d; } catch { return d; } };
  const saveNum  = (k, v) => { try { localStorage.setItem(k, String(v)); } catch {} };

  /* ------------------------------------------------------------------
     STATE
  ------------------------------------------------------------------ */
  const state = {
    history: [{ view: "home", projectId: null }],
    histIdx: 0,
    activeCategory: "All",
    searchQuery: "",
    carouselIdx: 0,
    carouselTimer: null,
    trackIdx: 0,
    isPlaying: false,
    isMuted: false,
    isShuffle: false,
    isRepeat: false,
    volume: loadNum("pf_vol", 0.7),
    saved: loadSet("pf_saved"),
    isSeeking: false,
    toastTimer: null,
  };

  /* ------------------------------------------------------------------
     DOM REFS
  ------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const dom = {
    shell:          $("app-shell"),
    sidebar:        $("sidebar"),
    sidebarBack:    $("sidebar-backdrop"),
    btnMobMenu:     $("btn-mobile-menu"),
    btnCloseSb:     $("btn-close-sidebar"),
    btnBack:        $("btn-back"),
    btnForward:     $("btn-forward"),
    searchInput:    $("search-input"),
    searchClear:    $("search-clear"),
    brandHome:      $("btn-brand-home"),
    brandName:      $("brand-name"),
    sidebarPlus:    $("btn-sidebar-plus"),
    highlightsList: $("highlights-list"),
    navItems:       document.querySelectorAll(".nav-item[data-view]"),
    mobileNavItems: document.querySelectorAll(".mobile-nav-btn[data-view]"),
    mainContent:    $("main-content"),
    rightSidebar:   $("right-sidebar"),
    // Top bar avatar
    topAvatar:      $("top-avatar-initials"),
    btnProfileAvt:  $("btn-profile-avatar"),
    btnNotif:       $("btn-notifications"),
    // Player
    playerCover:    $("player-cover"),
    playerTitle:    $("player-title"),
    playerArtist:   $("player-artist"),
    btnFavorite:    $("btn-favorite"),
    iconPlusSave:   $("icon-plus-save"),
    iconCheckSaved: $("icon-check-saved"),
    btnPrev:        $("btn-prev"),
    btnPlay:        $("btn-play-pause"),
    iconPlay:       $("icon-play"),
    iconPause:      $("icon-pause"),
    btnNext:        $("btn-next"),
    btnShuffle:     $("btn-shuffle"),
    btnRepeat:      $("btn-repeat"),
    btnLyrics:      $("btn-lyrics"),
    btnQueue:       $("btn-queue"),
    btnDevice:      $("btn-device"),
    currentTime:    $("current-time"),
    totalDuration:  $("total-duration"),
    seekSlider:     $("seek-slider"),
    btnMute:        $("btn-mute"),
    iconVolHigh:    $("icon-vol-high"),
    iconVolMuted:   $("icon-vol-muted"),
    volSlider:      $("volume-slider"),
    eqMobile:       $("player-eq-mobile"),
    toast:          $("toast"),
  };

  /* ------------------------------------------------------------------
     SVG ICON LIBRARY
  ------------------------------------------------------------------ */
  const IC = {
    play:     `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>`,
    pause:    `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    github:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    mail:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    verified: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 2.1 3.1-.3.8 3 2.7 1.6-1.1 2.9 1.1 2.9-2.7 1.6-.8 3-3.1-.3L12 22l-2.4-2.1-3.1.3-.8-3-2.7-1.6 1.1-2.9L3 8.4l2.7-1.6.8-3 3.1.3L12 2zm-1.2 13.1l5.2-5.2-1.4-1.4-3.8 3.8-1.6-1.6-1.4 1.4 3 3z"/></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowRight:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

    // Cover icons per project type
    map:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 20L3 17V4l6 3m0 13l6-3M9 7l6 3M15 4l6 3v13l-6-3M15 4v13" stroke-linejoin="round"/></svg>`,
    sparkles:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" stroke-linejoin="round"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" stroke-linejoin="round"/></svg>`,
    chart:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 20V10M12 20V4M6 20v-6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    cpu:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></svg>`,
    database:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`,
    workflow:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="6" height="4" rx="1"/><rect x="16" y="3" width="6" height="4" rx="1"/><rect x="9" y="10" width="6" height="4" rx="1"/><rect x="2" y="17" width="6" height="4" rx="1"/><rect x="16" y="17" width="6" height="4" rx="1"/><path d="M5 7v2.5a1 1 0 0 0 1 1h4M19 7v2.5a1 1 0 0 1-1 1h-4M12 14v1.5a1 1 0 0 1-1 1H5M12 14v1.5a1 1 0 0 0 1 1h6" stroke-linecap="round"/></svg>`,
    globe:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" stroke-linecap="round"/></svg>`,
    music:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  };

  /* ------------------------------------------------------------------
     HELPERS
  ------------------------------------------------------------------ */
  const esc = (s) => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  const fmtTime = (s) => { if (!isFinite(s)||s<0) return "0:00"; const m=Math.floor(s/60),sc=Math.floor(s%60); return `${m}:${sc.toString().padStart(2,"0")}`; };
  const getIcon = (name) => IC[name] || IC.sparkles;
  const getCoverStyle = (item) => `background:linear-gradient(135deg,${item.accentFrom||"#1DB954"} 0%,${item.accentTo||"#0a1a0a"} 100%);`;

  function renderCover(item, fallback = "sparkles") {
    if (item.coverImage) return `<img src="${esc(item.coverImage)}" alt="${esc(item.title||item.name||"")}" loading="lazy"/>`;
    return getIcon(item.coverIcon || fallback);
  }

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2500);
  }

  function setSliderProgress(input, pct) {
    input.style.setProperty("--progress", `${Math.max(0,Math.min(100,pct))}%`);
  }

  function getGreeting() {
    const h = new Date().getHours();
    return h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
  }

  /* ------------------------------------------------------------------
     HTML5 AUDIO ENGINE
  ------------------------------------------------------------------ */
  const audio = new Audio();
  audio.preload = "metadata";
  audio.volume = state.volume;

  function getTrack() { return DATA.tracks[state.trackIdx] || DATA.tracks[0]; }

  function syncPlayerUI() {
    const t = getTrack();
    dom.playerTitle.textContent  = t.title;
    dom.playerArtist.textContent = t.artist;
    dom.playerCover.style.cssText = getCoverStyle(t);
    dom.playerCover.innerHTML = renderCover(t, "music");

    const saved = state.saved.has(t.id);
    dom.btnFavorite.classList.toggle("is-saved", saved);
    dom.btnFavorite.setAttribute("aria-pressed", String(saved));
    dom.iconPlusSave.classList.toggle("hidden", saved);
    dom.iconCheckSaved.classList.toggle("hidden", !saved);

    dom.iconPlay.classList.toggle("hidden", state.isPlaying);
    dom.iconPause.classList.toggle("hidden", !state.isPlaying);
    dom.btnPlay.setAttribute("aria-label", state.isPlaying ? "Pause" : "Play");
    if (dom.eqMobile) {
      dom.eqMobile.classList.toggle("is-playing", state.isPlaying);
      dom.eqMobile.classList.toggle("eq-live", state.isPlaying && !Motion.reduced);
    }

    // Mute icons
    const muted = state.isMuted || state.volume === 0;
    dom.iconVolHigh.classList.toggle("hidden", muted);
    dom.iconVolMuted.classList.toggle("hidden", !muted);
    dom.volSlider.value = String(state.isMuted ? 0 : state.volume);
    setSliderProgress(dom.volSlider, (state.isMuted ? 0 : state.volume) * 100);

    // Shuffle / Repeat
    if (dom.btnShuffle) dom.btnShuffle.classList.toggle("on-green", state.isShuffle);
    if (dom.btnRepeat)  dom.btnRepeat.classList.toggle("on-green",  state.isRepeat);

    // Hero play button
    const heroBtn = document.getElementById("btn-hero-play");
    if (heroBtn) heroBtn.innerHTML = state.isPlaying ? `${IC.pause}<span>Pause</span>` : `${IC.play}<span>Play Chill Mix</span>`;

    // Track cards on home
    document.querySelectorAll(".thumb-card[data-track-idx]").forEach((el) => {
      const isC = Number(el.dataset.trackIdx) === state.trackIdx;
      const pb = el.querySelector(".thumb-play-btn");
      if (pb) pb.innerHTML = isC && state.isPlaying ? IC.pause : IC.play;
    });
  }

  function loadTrack(idx, autoPlay = false) {
    const count = DATA.tracks.length;
    state.trackIdx = ((idx % count) + count) % count;
    const t = getTrack();
    audio.src = t.url;
    audio.load();
    dom.currentTime && (dom.currentTime.textContent = "0:00");
    dom.totalDuration && (dom.totalDuration.textContent = t.durationLabel || "0:00");
    dom.seekSlider && (dom.seekSlider.value = "0");
    dom.seekSlider && setSliderProgress(dom.seekSlider, 0);
    applyTrackAccent();
    if (autoPlay) playAudio(); else { state.isPlaying = false; syncPlayerUI(); }
  }

  function playAudio() {
    const p = audio.play();
    if (p && p.then) {
      p.then(() => { state.isPlaying = true; syncPlayerUI(); })
       .catch(() => { state.isPlaying = false; syncPlayerUI(); showToast("Click Play to start background music"); });
    } else { state.isPlaying = true; syncPlayerUI(); }
  }

  function togglePlay() {
    if (state.isPlaying) { audio.pause(); state.isPlaying = false; syncPlayerUI(); }
    else playAudio();
  }

  function nextTrack() {
    if (state.isShuffle) {
      let ni = state.trackIdx;
      while (ni === state.trackIdx && DATA.tracks.length > 1) ni = Math.floor(Math.random() * DATA.tracks.length);
      loadTrack(ni, true);
    } else loadTrack(state.trackIdx + 1, true);
  }
  function prevTrack() {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    loadTrack(state.trackIdx - 1, true);
  }
  function toggleSave() {
    const t = getTrack();
    if (state.saved.has(t.id)) { state.saved.delete(t.id); showToast(`Removed "${t.title}"`); }
    else { state.saved.add(t.id); showToast(`Saved "${t.title}"`); }
    saveSet("pf_saved", state.saved);
    syncPlayerUI();
  }
  function toggleMute() { state.isMuted = !state.isMuted; audio.muted = state.isMuted; syncPlayerUI(); }
  function toggleShuffle() { state.isShuffle = !state.isShuffle; syncPlayerUI(); }
  function toggleRepeat() {
    state.isRepeat = !state.isRepeat;
    audio.loop = state.isRepeat;
    syncPlayerUI();
  }

  audio.addEventListener("loadedmetadata", () => {
    if (isFinite(audio.duration) && dom.totalDuration) dom.totalDuration.textContent = fmtTime(audio.duration);
  });
  audio.addEventListener("timeupdate", () => {
    if (state.isSeeking) return;
    const cur = audio.currentTime || 0;
    if (dom.currentTime) dom.currentTime.textContent = fmtTime(cur);
    if (isFinite(audio.duration) && audio.duration > 0 && dom.seekSlider) {
      const pct = (cur / audio.duration) * 100;
      dom.seekSlider.value = String(pct);
      setSliderProgress(dom.seekSlider, pct);
    }
  });
  audio.addEventListener("play",  () => { state.isPlaying = true;  syncPlayerUI(); startEqLoop(); });
  audio.addEventListener("pause", () => { state.isPlaying = false; syncPlayerUI(); });
  audio.addEventListener("ended", () => { if (!state.isRepeat) nextTrack(); });

  /* ------------------------------------------------------------------
     FEATURED CAROUSEL
  ------------------------------------------------------------------ */
  const CAROUSEL_PROJECTS = DATA.projects.filter((p) => p.featuredCarousel);
  const SLIDE_THEMES = [
    { bgClass: "",             borderClass: "",              labelClass: "",             barClass: ""        },
    { bgClass: "slide-cyan",   borderClass: "cyan-border",   labelClass: "cyan-text",    barClass: "cyan"    },
    { bgClass: "slide-purple", borderClass: "purple-border", labelClass: "purple-text",  barClass: "purple"  },
  ];

  function renderCarouselSlide(proj, idx) {
    const theme = SLIDE_THEMES[idx % SLIDE_THEMES.length];
    return `
      <div class="carousel-slide" data-slide="${idx}">
        <div class="carousel-slide-bg ${esc(theme.bgClass)}"></div>
        <div class="carousel-content">
          <div class="featured-tag">
            <span class="featured-dot"></span>
            <span>FEATURED</span>
          </div>
          <h2 class="carousel-title">${esc(proj.title)}</h2>
          <p class="carousel-desc">${esc(proj.overview)}</p>
          <div class="carousel-actions">
            <button class="btn-green-pill" data-open-project="${esc(proj.id)}" type="button">
              ${IC.external}<span>View Case Study</span>
            </button>
            ${proj.liveDemoUrl ? `<a class="btn-dark-pill" href="${esc(proj.liveDemoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo</a>` : ""}
          </div>
        </div>
        <div class="carousel-mockup" aria-hidden="true">
          <div class="mockup-screen ${esc(theme.borderClass)}">
            <div class="mockup-bar">
              <span class="mockup-dot" style="background:#ff5f56"></span>
              <span class="mockup-dot" style="background:#ffbd2e"></span>
              <span class="mockup-dot" style="background:#27c93f"></span>
            </div>
            <div class="mockup-body">
              <div class="mockup-label ${esc(theme.labelClass)}">${esc(proj.mockupLabel || proj.title)}</div>
              <div class="mockup-metric">${esc(proj.mockupMetric || proj.category)}</div>
              <div class="mockup-bar-chart">
                <span style="height:60%"></span><span style="height:40%"></span>
                <span style="height:80%"></span><span style="height:55%"></span>
                <span style="height:70%"></span>
              </div>
            </div>
          </div>
          <div class="mockup-stand"></div>
          <div class="mockup-base"></div>
        </div>
      </div>`;
  }

  function buildCarouselDots() {
    return CAROUSEL_PROJECTS.map((_, i) =>
      `<button class="carousel-dot${i === state.carouselIdx ? " active" : ""}" data-carousel-dot="${i}" aria-label="Slide ${i+1}" type="button"></button>`
    ).join("");
  }

  function goCarousel(idx) {
    const count = CAROUSEL_PROJECTS.length;
    state.carouselIdx = ((idx % count) + count) % count;
    const wrap = document.getElementById("carousel-slides-wrap");
    const dots = document.querySelectorAll(".carousel-dot");
    if (wrap) {
      Array.from(wrap.children).forEach((el, i) => { el.style.display = i === state.carouselIdx ? "flex" : "none"; });
    }
    dots.forEach((d, i) => d.classList.toggle("active", i === state.carouselIdx));
    resetCarouselTimer();
  }

  function resetCarouselTimer() {
    clearInterval(state.carouselTimer);
    if (CAROUSEL_PROJECTS.length > 1) {
      state.carouselTimer = setInterval(() => goCarousel(state.carouselIdx + 1), 6000);
    }
  }

  /* ------------------------------------------------------------------
     NAVIGATION / HISTORY
  ------------------------------------------------------------------ */
  function getRoute() { return state.history[state.histIdx]; }

  function syncHash(route) {
    const h = route.view === "project" && route.projectId ? `#project/${route.projectId}` : `#${route.view}`;
    if (window.location.hash !== h) history.replaceState(null, "", h);
  }

  function navigate(view, projectId = null, push = true) {
    state.searchQuery = ""; dom.searchInput.value = ""; dom.searchClear.classList.add("hidden");
    const cur = getRoute();
    if (push && !(cur.view === view && cur.projectId === projectId)) {
      state.history = state.history.slice(0, state.histIdx + 1);
      state.history.push({ view, projectId });
      state.histIdx = state.history.length - 1;
    }
    syncHash(getRoute());
    closeMobileSidebar();
    renderView();
    if (dom.mainContent) dom.mainContent.scrollTop = 0;
  }

  function goBack()    { if (state.histIdx > 0)                        { state.histIdx--; clearSearch(); syncHash(getRoute()); renderView(); dom.mainContent.scrollTop=0; } }
  function goForward() { if (state.histIdx < state.history.length - 1) { state.histIdx++; clearSearch(); syncHash(getRoute()); renderView(); dom.mainContent.scrollTop=0; } }
  function clearSearch() { state.searchQuery=""; dom.searchInput.value=""; dom.searchClear.classList.add("hidden"); }

  function updateNavHighlights() {
    const route = getRoute();
    const v = state.searchQuery ? "" : route.view === "project" ? "projects" : route.view;
    dom.navItems.forEach(b => b.classList.toggle("active", b.dataset.view === v));
    dom.mobileNavItems.forEach(b => b.classList.toggle("active", b.dataset.view === v));
    dom.btnBack.disabled    = state.histIdx <= 0;
    dom.btnForward.disabled = state.histIdx >= state.history.length - 1;
  }

  function openMobileSidebar()  { dom.sidebar.classList.add("open"); dom.sidebarBack.classList.add("open"); document.body.style.overflow="hidden"; }
  function closeMobileSidebar() { dom.sidebar.classList.remove("open"); dom.sidebarBack.classList.remove("open"); document.body.style.overflow=""; }

  /* ------------------------------------------------------------------
     LEFT SIDEBAR SHELL RENDER (Highlights & Mentors list)
  ------------------------------------------------------------------ */
  function renderSidebarShell() {
    const { profile } = DATA;
    if (dom.brandName) dom.brandName.textContent = profile.brandName || "My Portfolio";
    if (dom.topAvatar) dom.topAvatar.textContent = profile.initials || "LS";

    if (!dom.highlightsList) return;
    dom.highlightsList.innerHTML = (profile.highlights || []).map(h => `
      <li>
        <button class="hl-item" type="button">
          <span class="hl-avatar" style="background:${esc(h.accent||"#1DB954")}">${esc(h.initials)}</span>
          <span class="hl-info">
            <span class="hl-title">${esc(h.title)}</span>
            <span class="hl-note">${esc(h.note)}</span>
          </span>
        </button>
      </li>
    `).join("");
  }

  /* ------------------------------------------------------------------
     RIGHT SIDEBAR RENDER (Profile, Stats, Contacts, Progress)
  ------------------------------------------------------------------ */
  function renderRightSidebar(view) {
    if (!dom.rightSidebar) return;
    const { profile } = DATA;

    // About view: show the lanyard ID badge in the right panel
    if (view === "about") {
      dom.rightSidebar.innerHTML = `
        <div class="rs-badge-wrap">
          <div class="badge-stage" id="badge-stage" role="img" aria-label="ID badge: ${esc(profile.name)}, ${esc(profile.aboutRole || profile.shortRole)}, ${esc(profile.location)}">
            <div class="lanyard-assembly" id="lanyard-assembly">
              <div class="badge-swing">
                <div class="lanyard-strap"><span class="strap-clip">${esc(profile.initials || "LS")}</span></div>
                <article class="id-badge">
                  <div class="badge-slot" aria-hidden="true"></div>
                  <div class="badge-head">
                    <span class="badge-avatar">${esc(profile.initials || "LS")}</span>
                    <div class="badge-id">
                      <span class="badge-name">${esc(profile.name)}${profile.verified ? IC.verified : ""}</span>
                      <span class="badge-role">${esc(profile.shortRole)}</span>
                    </div>
                  </div>
                  <dl class="badge-meta">
                    <div>
                      <dt>ROLE</dt>
                      <dd>${esc(profile.aboutRole || profile.shortRole)}</dd>
                    </div>
                    <div>
                      <dt>BASE</dt>
                      <dd>📍 ${esc(profile.location)}</dd>
                    </div>
                    <div>
                      <dt>STATUS</dt>
                      <dd><span class="status-green-dot"></span>${esc(profile.statusText || "Open to opportunities")}</dd>
                    </div>
                  </dl>
                  <div class="badge-strip">● VERIFIED · OPEN TO WORK</div>
                </article>
              </div>
            </div>
          </div>
        </div>
      `;
      setupCounters(dom.rightSidebar);
      initBadge();
      return;
    }

    // Default (Home view): profile stats panel
    const cwo = profile.currentlyWorkingOn;
    const cwProj = cwo ? DATA.projects.find(p => p.id === cwo.projectId) : null;

    dom.rightSidebar.innerHTML = `
      <!-- Profile Header -->
      <div class="rs-profile">
        <div class="rs-avatar">
          ${profile.avatarImage ? `<img src="${esc(profile.avatarImage)}" alt="${esc(profile.name)}"/>` : esc(profile.initials)}
        </div>
        <div>
          <div class="rs-name">
            ${esc(profile.name)}
            ${profile.verified ? `${IC.verified}` : ""}
          </div>
          <div class="rs-role">${esc(profile.shortRole)}</div>
        </div>
      </div>

      <!-- Bio Summary -->
      <p class="rs-bio">${esc(profile.sidebarBio || profile.fullBio?.split("\n")[0] || "")}</p>

      <!-- 2x2 Stats Grid -->
      <div class="rs-stats">
        ${(profile.sidebarStats || []).map(s => `
          <div class="rs-stat">
            <span class="rs-stat-val">${esc(s.value)}</span>
            <span class="rs-stat-label">${esc(s.label)}</span>
          </div>
        `).join("")}
      </div>

      <!-- Contact Action Rows -->
      <div class="rs-contacts">
        ${(profile.contacts || []).map(c => {
          const icon = IC[c.icon] || IC.mail;
          if (c.copyValue) {
            return `
              <div class="rs-contact-row" style="cursor:pointer;" data-copy="${esc(c.copyValue)}">
                <span class="rs-contact-left">
                  <span class="rs-contact-icon">${icon}</span>
                  <span>
                    <span class="rs-contact-label">${esc(c.label)}</span>
                    <span class="rs-contact-sub">${esc(c.subtext)}</span>
                  </span>
                </span>
                <button class="rs-contact-btn" data-copy="${esc(c.copyValue)}" type="button">${esc(c.buttonText)}</button>
              </div>`;
          }
          return `
            <a class="rs-contact-row" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
              <span class="rs-contact-left">
                <span class="rs-contact-icon">${icon}</span>
                <span>
                  <span class="rs-contact-label">${esc(c.label)}</span>
                  <span class="rs-contact-sub">${esc(c.subtext)}</span>
                </span>
              </span>
              <span class="rs-contact-btn">${esc(c.buttonText)}</span>
            </a>`;
        }).join("")}
      </div>

      <!-- Currently Working On -->
      ${cwo ? `
        <div class="rs-working">
          <div class="rs-working-heading">${esc(cwo.heading)}</div>
          <div class="rs-working-proj"${cwProj ? ` data-open-project="${esc(cwo.projectId)}"` : ""}>
            <span>${esc(cwo.projectName)}</span>
          </div>
          <div class="rs-working-sub">${esc(cwo.subtitle)}</div>
          <div class="rs-progress-bar-bg">
            <div class="rs-progress-bar-fill" style="width:${esc(String(cwo.progress || 0))}%"></div>
          </div>
          <div class="rs-progress-pct">${esc(String(cwo.progress || 0))}% complete</div>
        </div>
      ` : ""}
    `;
  }

  /* ------------------------------------------------------------------
     HOME VIEW
  ------------------------------------------------------------------ */
  function renderHomeView() {
    const { profile } = DATA;
    const recent = DATA.projects.filter(p => p.recentlyAdded);
    const tracks = DATA.tracks;

    const slides = CAROUSEL_PROJECTS.map((p, i) => renderCarouselSlide(p, i)).join("");
    const dots   = buildCarouselDots();

    const quickPicks = DATA.projects.slice(0, 4);

    return `
      <section class="view-section">
        <div class="greeting-row">
          <h1 class="greeting-title">${esc(profile.greetingTitle || "Hello, there!")}</h1>
          <p class="greeting-sub">${esc(profile.greetingSubtitle || "Let's build something amazing today.")}</p>
        </div>

        <!-- Numbered section label -->
        <div class="display-label" aria-hidden="true">
          <span class="dl-num">(01)</span><span class="dl-word">WORK</span>
        </div>

        <!-- Quick Picks Grid -->
        <div class="section-header" style="margin-bottom:10px;">
          <h2 class="section-title" style="font-size:1.05rem;">Quick Picks</h2>
          <button id="btn-shuffle-project" class="section-link" type="button">Shuffle Project</button>
        </div>
        <div class="quick-grid">
          ${quickPicks.map(p => `
            <div class="quick-card" data-open-project="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.title)}">
              <div class="quick-art" style="${getCoverStyle(p)}">${renderCover(p)}</div>
              <div class="quick-meta">
                <span class="quick-name">${esc(p.title)}</span>
                <span class="quick-cat">${esc(p.category)}</span>
              </div>
              <span class="quick-play" aria-hidden="true">${IC.play}</span>
            </div>
          `).join("")}
        </div>

        <!-- Featured Carousel -->
        <div class="featured-carousel">
          <div id="carousel-slides-wrap">
            ${slides}
          </div>
          ${CAROUSEL_PROJECTS.length > 1 ? `
            <div class="carousel-nav">
              <button class="carousel-btn" id="btn-carousel-prev" aria-label="Previous featured" type="button">${IC.arrowLeft}</button>
              <button class="carousel-btn" id="btn-carousel-next" aria-label="Next featured" type="button">${IC.arrowRight}</button>
            </div>
            <div class="carousel-dots">${dots}</div>
          ` : ""}
        </div>

        <!-- Recently Added -->
        <div class="shelf-block">
          <div class="section-header">
            <h2 class="section-title">Recently Added</h2>
            <button class="section-link" data-nav="projects" type="button">Show all</button>
          </div>
          <div class="h-scroll-wrap">
            ${recent.map(p => `
              <div class="thumb-card" data-open-project="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.title)}">
                <div class="thumb-art" style="${getCoverStyle(p)}">${renderCover(p)}</div>
                <p class="thumb-title">${esc(p.title)}</p>
                <p class="thumb-sub">${esc(p.category)}</p>
                <button class="thumb-play-btn" aria-hidden="true" tabindex="-1" type="button">${IC.play}</button>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Chill Tracks -->
        <div class="display-label" aria-hidden="true">
          <span class="dl-num">(02)</span><span class="dl-word">PLAY</span>
        </div>
        <div class="shelf-block">
          <div class="section-header">
            <h2 class="section-title">Study Mix</h2>
            <span class="section-link" style="cursor:default;">${tracks.length} Tracks</span>
          </div>
          <div class="h-scroll-wrap">
            ${tracks.map((t, idx) => `
              <div class="thumb-card track-card${idx === state.trackIdx ? " is-current" : ""}" data-track-idx="${idx}" tabindex="0" role="button" aria-label="${esc(t.title)}">
                <div class="thumb-art" style="${getCoverStyle(t)}">${renderCover(t, "music")}</div>
                <p class="thumb-title">${esc(t.title)}</p>
                <p class="thumb-sub">${esc(t.artist)}</p>
                <button class="thumb-play-btn" aria-hidden="true" tabindex="-1" type="button">${idx === state.trackIdx && state.isPlaying ? IC.pause : IC.play}</button>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     MY PROJECTS VIEW
  ------------------------------------------------------------------ */
  function renderProjectsView() {
    const cats = ["All", ...new Set(DATA.projects.map(p => p.category))];
    const list = DATA.projects.filter(p => {
      const catOk = state.activeCategory === "All" || p.category === state.activeCategory;
      if (!state.searchQuery) return catOk;
      const hay = [p.title, p.subtitle, p.category, p.overview, ...(p.techStack||[])].join(" ").toLowerCase();
      return catOk && hay.includes(state.searchQuery.toLowerCase());
    });

    return `
      <section class="view-section">
        <div class="greeting-row">
          <h1 class="greeting-title">My Projects</h1>
          <p class="greeting-sub">Tap any project to view full details, tech stack, and links.</p>
        </div>

        <div class="filter-pills">
          ${cats.map(c => `
            <button class="filter-pill${state.activeCategory === c ? " active" : ""}" data-category="${esc(c)}" type="button">${esc(c)}</button>
          `).join("")}
        </div>

        ${list.length === 0 ? `<div class="empty-state"><h3>No projects found</h3><p>Try a different filter or search term.</p></div>` : ""}
        <div class="projects-grid">
          ${list.map(p => `
            <article class="proj-card" data-open-project="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.title)}">
              <div class="proj-cover-wrap">
                <div class="proj-cover" style="${getCoverStyle(p)}">${renderCover(p)}</div>
                <span class="proj-year-badge">${esc(p.year)}</span>
                <span class="proj-float-btn" aria-hidden="true">${IC.play}</span>
              </div>
              <h3 class="proj-title">${esc(p.title)}</h3>
              <p class="proj-sub">${esc(p.subtitle)}</p>
              <div class="proj-tags">
                ${(p.techStack||[]).slice(0,3).map(t=>`<span class="proj-tag">${esc(t)}</span>`).join("")}
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     PROJECT DETAIL VIEW
  ------------------------------------------------------------------ */
  function renderProjectDetailView(id) {
    const proj = DATA.projects.find(p => p.id === id) || DATA.projects[0];
    if (!proj) return renderProjectsView();
    const tl = proj.tracklist || [];

    return `
      <section class="view-section">
        <div class="proj-detail-hero" style="background:linear-gradient(145deg,${esc(proj.accentFrom)}22 0%,#181818 60%,#121212 100%);">
          <div class="proj-detail-art" style="${getCoverStyle(proj)}">${renderCover(proj)}</div>
          <div class="proj-detail-info">
            <div class="proj-type-label">
              <span>Project Album</span>
              <span>•</span>
              <span>${esc(proj.category)}</span>
            </div>
            <h1 class="proj-detail-title">${esc(proj.title)}</h1>
            <p class="proj-detail-overview">${esc(proj.overview)}</p>
            <div class="proj-detail-meta">
              <strong>${esc(DATA.profile.name)}</strong>
              <span>•</span><span>${esc(proj.year)}</span>
              <span>•</span><span>${tl.length} Highlights</span>
              ${proj.metrics ? `<span>•</span><span>${esc(proj.metrics)}</span>` : ""}
            </div>
          </div>
        </div>

        <div class="proj-actions">
          ${proj.liveDemoUrl ? `<a class="btn-green-pill" href="${esc(proj.liveDemoUrl)}" target="_blank" rel="noopener noreferrer">${IC.external}<span>Live Demo</span></a>` : ""}
          ${proj.githubUrl   ? `<a class="btn-dark-pill" href="${esc(proj.githubUrl)}" target="_blank" rel="noopener noreferrer">${IC.github}<span>GitHub</span></a>` : ""}
          <button class="btn-dark-pill" data-nav="projects" type="button">← All Projects</button>
        </div>

        <div class="tech-stack">
          ${(proj.techStack||[]).map(t=>`<span class="tech-pill">${esc(t)}</span>`).join("")}
        </div>

        ${tl.length ? `
          <div class="tracklist-card">
            <div class="tracklist-header">
              <span style="text-align:center">#</span>
              <span>Feature Highlights</span>
              <span style="text-align:center">Module</span>
              <span style="text-align:right">Focus</span>
            </div>
            ${tl.map(item => `
              <div class="track-row">
                <span class="track-num">${esc(item.number)}</span>
                <div>
                  <div class="track-name">${esc(item.title)}</div>
                  <div class="track-desc">${esc(item.detail)}</div>
                </div>
                <span class="track-tag">${esc(item.tag)}</span>
                <span class="track-dur">${esc(item.duration)}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     ABOUT ME VIEW
  ------------------------------------------------------------------ */
  function renderAboutView() {
    const { profile } = DATA;
    const topProj = DATA.projects.filter(p => p.topProject).slice(0, 3);
    const paras = (profile.fullBio || "").split(/\n\n+/);

    return `
      <section class="view-section">
        <!-- Numbered section label -->
        <div class="display-label" aria-hidden="true">
          <span class="dl-num">(01)</span><span class="dl-word">ABOUT</span>
        </div>

        <!-- Profile Hero -->
        <div class="about-hero">
          <div class="about-portrait">
            ${profile.portraitImage
              ? `<img src="${esc(profile.portraitImage)}" alt="${esc(profile.name)}"/>`
              : `<span class="about-monogram">${esc(profile.initials)}</span>`}
          </div>
          <div class="about-info">
            ${profile.verified ? `<div class="about-verified-row">${IC.verified}<span>${esc(profile.education?.institution || profile.verifiedLabel || "Verified")}</span></div>` : ""}
            <h1 class="about-name">${esc(profile.name)}</h1>
            <p class="about-role">${esc(profile.aboutRole || profile.shortRole)}</p>
            <div class="about-location-row">
              <span class="about-location">📍 ${esc(profile.location)}</span>
              <span class="about-status"><span class="status-green-dot"></span>${esc(profile.statusText || "Open to opportunities")}</span>
            </div>
          </div>
        </div>

        <!-- 4-col Stats -->
        <div class="about-stats-row" style="margin-bottom:22px;">
          ${(profile.aboutStats || []).map(s => `
            <div class="about-stat">
              <span class="about-stat-val">${esc(s.value)}</span>
              <span class="about-stat-label">${esc(s.label)}</span>
            </div>
          `).join("")}
        </div>

        <!-- Bio + Top Projects Grid -->
        <div class="about-grid">
          <div class="panel-card">
            <h3>About Me</h3>
            ${paras.map(p => `<p class="bio-text">${esc(p)}</p>`).join("")}
            <div class="skill-pills">
              ${(profile.skills || []).map(s => `<span class="skill-pill">${esc(s)}</span>`).join("")}
            </div>
          </div>

          <div class="panel-card">
            <h3>Top Projects</h3>
            <div class="top-proj-list">
              ${topProj.map(p => `
                <div class="top-proj-item" data-open-project="${esc(p.id)}" tabindex="0" role="button">
                  <div class="top-proj-thumb" style="${getCoverStyle(p)}">${renderCover(p)}</div>
                  <div>
                    <div class="top-proj-name">${esc(p.title)}</div>
                    <div class="top-proj-cat">${esc(p.category)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
            <button class="see-all-link" data-nav="projects" type="button">See all projects →</button>
          </div>
        </div>

        <!-- Popular Tech Stack -->
        ${(profile.skillProficiencies || []).length ? `
          <div class="display-label" aria-hidden="true">
            <span class="dl-num">(02)</span><span class="dl-word">STACK</span>
          </div>
          <div class="tracklist-card" style="margin-bottom:16px;">
            <div class="tracklist-header">
              <span style="text-align:center">#</span>
              <span>Popular Tech Stack</span>
              <span style="text-align:center">Domain</span>
              <span style="text-align:right">Level</span>
            </div>
            ${profile.skillProficiencies.map((s, idx) => `
              <div class="track-row">
                <span class="track-num">${idx + 1}</span>
                <div>
                  <div class="track-name">${esc(s.name)}</div>
                </div>
                <span class="track-tag">${esc(s.category)}</span>
                <span class="track-dur" style="color:var(--green);font-weight:700;">${esc(s.level)}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}

        <!-- Education -->
        ${profile.education ? `
          <div class="panel-card" style="margin-bottom:16px;">
            <h3>Education</h3>
            <div style="display:flex;align-items:flex-start;gap:12px;">
              <div>
                <div style="font-size:.94rem;font-weight:700;">${esc(profile.education.institution)}</div>
                <div style="font-size:.82rem;color:var(--text-70);margin-top:3px;">${esc(profile.education.degree)}</div>
                <div style="font-family:var(--mono);font-size:.74rem;color:var(--cyan);margin-top:3px;">${esc(profile.education.period)}</div>
              </div>
            </div>
          </div>
        ` : ""}

        <!-- Contacts visible on mobile inside About -->
        <div class="display-label" aria-hidden="true">
          <span class="dl-num">(03)</span><span class="dl-word">CONNECT</span>
        </div>
        <div class="panel-card" style="margin-bottom:16px;">
          <h3>Connect</h3>
          <div class="rs-contacts" style="border:none;padding:0;">
            ${(profile.contacts || []).map(c => {
              const icon = IC[c.icon] || IC.mail;
              if (c.copyValue) {
                return `
                  <div class="rs-contact-row" style="cursor:pointer;" data-copy="${esc(c.copyValue)}">
                    <span class="rs-contact-left">
                      <span class="rs-contact-icon">${icon}</span>
                      <span>
                        <span class="rs-contact-label">${esc(c.label)}</span>
                        <span class="rs-contact-sub">${esc(c.subtext)}</span>
                      </span>
                    </span>
                    <button class="rs-contact-btn" data-copy="${esc(c.copyValue)}" type="button">${esc(c.buttonText)}</button>
                  </div>`;
              }
              return `
                <a class="rs-contact-row" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
                  <span class="rs-contact-left">
                    <span class="rs-contact-icon">${icon}</span>
                    <span>
                      <span class="rs-contact-label">${esc(c.label)}</span>
                      <span class="rs-contact-sub">${esc(c.subtext)}</span>
                    </span>
                  </span>
                  <span class="rs-contact-btn">${esc(c.buttonText)}</span>
                </a>`;
            }).join("")}
          </div>
        </div>

        <!-- CTA Banner -->
        ${profile.workTogether ? `
          <div class="work-together-banner">
            <h2 class="wt-title">${esc(profile.workTogether.title)}</h2>
            <p class="wt-sub">${esc(profile.workTogether.subtitle)}</p>
            <div class="wt-actions">
              <a class="btn-green-pill" href="${esc(profile.workTogether.primaryUrl)}" target="_blank" rel="noopener noreferrer">
                ${IC.linkedin}<span>${esc(profile.workTogether.primaryLabel)}</span>
              </a>
              ${profile.workTogether.secondaryEmail ? `
                <button class="btn-dark-pill" data-copy="${esc(profile.workTogether.secondaryEmail)}" type="button">
                  ${IC.mail}<span>${esc(profile.workTogether.secondaryLabel || "Email Me")}</span>
                </button>
              ` : ""}
            </div>
          </div>
        ` : ""}
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     SEARCH RESULTS VIEW
  ------------------------------------------------------------------ */
  function renderSearchView(q) {
    const qLo = q.trim().toLowerCase();
    const pMatches = DATA.projects.filter(p => [p.title,p.subtitle,p.category,p.overview,...(p.techStack||[])].join(" ").toLowerCase().includes(qLo));
    const tMatches = DATA.tracks.filter(t   => [t.title,t.artist].join(" ").toLowerCase().includes(qLo));
    const total = pMatches.length + tMatches.length;

    if (total === 0) return `
      <section class="view-section">
        <div class="empty-state">
          <h3>No results for "${esc(q)}"</h3>
          <p>Try searching for Python, Hippo AI, Playfolio, SQL, or Deewane.</p>
          <button id="btn-clear-search" class="btn-dark-pill" type="button">Clear Search</button>
        </div>
      </section>`;

    return `
      <section class="view-section">
        <div class="greeting-row">
          <h1 class="greeting-title">Search Results</h1>
          <p class="greeting-sub">${total} match${total===1?"":"es"} for "${esc(q)}"</p>
        </div>
        ${pMatches.length ? `
          <div class="shelf-block">
            <div class="section-header"><h2 class="section-title">Projects (${pMatches.length})</h2></div>
            <div class="projects-grid">
              ${pMatches.map(p => `
                <article class="proj-card" data-open-project="${esc(p.id)}" tabindex="0" role="button">
                  <div class="proj-cover-wrap">
                    <div class="proj-cover" style="${getCoverStyle(p)}">${renderCover(p)}</div>
                    <span class="proj-float-btn" aria-hidden="true">${IC.play}</span>
                  </div>
                  <h3 class="proj-title">${esc(p.title)}</h3>
                  <p class="proj-sub">${esc(p.subtitle)}</p>
                  <div class="proj-tags">${(p.techStack||[]).slice(0,3).map(t=>`<span class="proj-tag">${esc(t)}</span>`).join("")}</div>
                </article>
              `).join("")}
            </div>
          </div>
        ` : ""}
        ${tMatches.length ? `
          <div class="shelf-block">
            <div class="section-header"><h2 class="section-title">Tracks (${tMatches.length})</h2></div>
            <div class="h-scroll-wrap">
              ${tMatches.map((t, idx) => `
                <div class="thumb-card" data-track-idx="${DATA.tracks.indexOf(t)}" tabindex="0" role="button">
                  <div class="thumb-art" style="${getCoverStyle(t)}">${renderCover(t, "music")}</div>
                  <p class="thumb-title">${esc(t.title)}</p>
                  <p class="thumb-sub">${esc(t.artist)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     MASTER RENDER DISPATCH
  ------------------------------------------------------------------ */
  let renderSeq = 0;
  let lastRouteKey = null;

  function renderView() {
    updateNavHighlights();
    clearInterval(state.carouselTimer);

    const seq = ++renderSeq;
    const doRender = () => {
      if (seq !== renderSeq) return;

      if (state.searchQuery.trim()) {
        dom.mainContent.innerHTML = renderSearchView(state.searchQuery);
      } else {
        const r = getRoute();
        switch (r.view) {
          case "about":    dom.mainContent.innerHTML = renderAboutView(); break;
          case "projects": dom.mainContent.innerHTML = renderProjectsView(); break;
          case "project":  dom.mainContent.innerHTML = renderProjectDetailView(r.projectId); break;
          default: {
            dom.mainContent.innerHTML = renderHomeView();
            // Initialise carousel display after render
            const wrap = document.getElementById("carousel-slides-wrap");
            if (wrap) {
              Array.from(wrap.children).forEach((el,i) => el.style.display = i===state.carouselIdx ? "flex" : "none");
            }
            resetCarouselTimer();
            break;
          }
        }
      }

      // Show/hide right sidebar: on Home or About view on wide screens
      const rr = getRoute();
      if (dom.rightSidebar) {
        const show = (rr.view === "home" || rr.view === "about") && !state.searchQuery;
        dom.rightSidebar.style.display = show ? "" : "none";
        if (show) renderRightSidebar(rr.view);
      }

      dom.mainContent.scrollTop = 0;
      afterRender();
    };

    const route = getRoute();
    const key = route.view + ":" + (route.projectId || "");
    const canAnimate = !Motion.reduced
      && !state.searchQuery.trim()
      && key !== lastRouteKey
      && !!dom.mainContent.querySelector(".view-section");

    if (canAnimate) {
      dom.mainContent.classList.add("view-exiting");
      setTimeout(() => {
        dom.mainContent.classList.remove("view-exiting");
        doRender();
      }, 150);
    } else {
      dom.mainContent.classList.remove("view-exiting");
      doRender();
    }

    if (!state.searchQuery.trim()) lastRouteKey = key;
  }

  /* ------------------------------------------------------------------
     EVENT DELEGATION
  ------------------------------------------------------------------ */
  function handleClick(target) {
    // Open project
    const proj = target.closest("[data-open-project]");
    if (proj) { navigate("project", proj.dataset.openProject); return; }

    // Nav (data-nav attribute)
    const nav = target.closest("[data-nav]");
    if (nav) { navigate(nav.dataset.nav); return; }

    // Category filter
    const filt = target.closest(".filter-pill[data-category]");
    if (filt) { state.activeCategory = filt.dataset.category; renderView(); return; }

    // Track card
    const tcard = target.closest("[data-track-idx]");
    if (tcard) {
      const idx = Number(tcard.dataset.trackIdx);
      if (idx === state.trackIdx) togglePlay(); else loadTrack(idx, true);
      return;
    }

    // Hero play & shuffle project
    if (target.closest("#btn-hero-play")) { togglePlay(); return; }
    if (target.closest("#btn-shuffle-project")) {
      const pick = DATA.projects[Math.floor(Math.random() * DATA.projects.length)];
      if (pick) navigate("project", pick.id);
      return;
    }

    // Carousel buttons
    if (target.closest("#btn-carousel-prev")) { goCarousel(state.carouselIdx - 1); return; }
    if (target.closest("#btn-carousel-next")) { goCarousel(state.carouselIdx + 1); return; }
    const dot = target.closest("[data-carousel-dot]");
    if (dot) { goCarousel(Number(dot.dataset.carouselDot)); return; }

    // Copy to clipboard
    const copyBtn = target.closest("[data-copy]");
    if (copyBtn) {
      const val = copyBtn.dataset.copy;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(val).then(() => showToast(`Copied: ${val}`)).catch(() => showToast(val));
      } else showToast(val);
      return;
    }

    // Clear search
    if (target.closest("#btn-clear-search")) { clearSearch(); renderView(); return; }

    // Right sidebar "Currently Working On" project link
    const cwLink = target.closest(".rs-working-proj[data-open-project]");
    if (cwLink) { navigate("project", cwLink.dataset.openProject); return; }
  }

  /* ------------------------------------------------------------------
     BIND EVENTS
  ------------------------------------------------------------------ */
  function bindEvents() {
    // Nav tabs
    dom.navItems.forEach(b => b.addEventListener("click", () => navigate(b.dataset.view)));
    dom.mobileNavItems.forEach(b => b.addEventListener("click", () => navigate(b.dataset.view)));

    // History
    dom.btnBack.addEventListener("click", goBack);
    dom.btnForward.addEventListener("click", goForward);

    // Mobile sidebar
    if (dom.btnMobMenu)  dom.btnMobMenu.addEventListener("click", openMobileSidebar);
    if (dom.btnCloseSb)  dom.btnCloseSb.addEventListener("click", closeMobileSidebar);
    if (dom.sidebarBack) dom.sidebarBack.addEventListener("click", closeMobileSidebar);

    // Brand home button
    if (dom.brandHome) dom.brandHome.addEventListener("click", () => navigate("home"));
    if (dom.sidebarPlus) dom.sidebarPlus.addEventListener("click", () => navigate("projects"));

    // Profile avatar -> About
    if (dom.btnProfileAvt) dom.btnProfileAvt.addEventListener("click", () => navigate("about"));
    if (dom.btnNotif) dom.btnNotif.addEventListener("click", () => showToast("No new notifications"));

    // Search
    dom.searchInput.addEventListener("input", e => {
      state.searchQuery = e.target.value;
      dom.searchClear.classList.toggle("hidden", !state.searchQuery);
      renderView();
    });
    dom.searchClear.addEventListener("click", () => { clearSearch(); renderView(); dom.searchInput.focus(); });

    // Keyboard shortcuts
    document.addEventListener("keydown", e => {
      const tag = document.activeElement?.tagName;
      const isField = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.key === "/" && !isField) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault(); dom.searchInput.focus(); return;
      }
      if (e.key === "Escape" && document.activeElement === dom.searchInput) dom.searchInput.blur();
      if (!isField && tag !== "BUTTON" && tag !== "A") {
        if (e.code === "Space") { e.preventDefault(); togglePlay(); }
        else if (e.code === "ArrowRight") { e.preventDefault(); nextTrack(); }
        else if (e.code === "ArrowLeft")  { e.preventDefault(); prevTrack(); }
      }
    });

    // Delegated clicks for main content and right sidebar
    dom.mainContent.addEventListener("click", e => handleClick(e.target));
    dom.mainContent.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const el = e.target.closest("[data-open-project],[data-track-idx],[data-nav]");
        if (el) { e.preventDefault(); handleClick(el); }
      }
    });
    if (dom.rightSidebar) {
      dom.rightSidebar.addEventListener("click", e => handleClick(e.target));
    }

    // Player controls
    dom.btnPlay.addEventListener("click", togglePlay);
    dom.btnNext.addEventListener("click", nextTrack);
    dom.btnPrev.addEventListener("click", prevTrack);
    dom.btnFavorite.addEventListener("click", toggleSave);
    dom.btnMute.addEventListener("click", toggleMute);
    if (dom.btnShuffle) dom.btnShuffle.addEventListener("click", toggleShuffle);
    if (dom.btnRepeat)  dom.btnRepeat.addEventListener("click", toggleRepeat);
    if (dom.btnLyrics)  dom.btnLyrics.addEventListener("click",  () => showToast(`Now Playing: ${getTrack().title}`));
    if (dom.btnQueue)   dom.btnQueue.addEventListener("click",   () => showToast(`Queue: ${DATA.tracks.map(t=>t.title).join(" → ")}`));
    if (dom.btnDevice)  dom.btnDevice.addEventListener("click",  () => showToast("Playing on this device"));

    // Seek
    dom.seekSlider?.addEventListener("input", e => {
      state.isSeeking = true;
      setSliderProgress(dom.seekSlider, parseFloat(e.target.value));
      if (isFinite(audio.duration)) dom.currentTime.textContent = fmtTime((parseFloat(e.target.value)/100)*audio.duration);
    });
    dom.seekSlider?.addEventListener("change", e => {
      if (isFinite(audio.duration)) audio.currentTime = (parseFloat(e.target.value)/100)*audio.duration;
      state.isSeeking = false;
    });

    // Volume
    dom.volSlider?.addEventListener("input", e => {
      state.volume = parseFloat(e.target.value);
      state.isMuted = state.volume === 0;
      audio.volume = state.volume;
      audio.muted  = state.isMuted;
      saveNum("pf_vol", state.volume);
      syncPlayerUI();
    });
  }

  /* ------------------------------------------------------------------
     INIT FROM URL HASH
  ------------------------------------------------------------------ */
  function initFromHash() {
    const h = window.location.hash.replace(/^#/, "");
    if (!h || h === "home") return;
    if (["about","projects"].includes(h)) { state.history = [{view:h,projectId:null}]; state.histIdx=0; }
    else if (h.startsWith("project/")) {
      const id = h.slice(8);
      if (DATA.projects.some(p=>p.id===id)) { state.history=[{view:"project",projectId:id}]; state.histIdx=0; }
    }
  }

  /* ------------------------------------------------------------------
     INTERACTIVE BLEND — motion layer
     (reveals, numbered sections support, tilt, counters, accent, EQ, badge)
     All of it is inert under prefers-reduced-motion.
  ------------------------------------------------------------------ */
  const Motion = {
    reduced: !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches),
    fine:    !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches),
  };

  const revealObserver = (!Motion.reduced && "IntersectionObserver" in window)
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("rv-in"); obs.unobserve(en.target); }
        });
      }, { root: dom.mainContent, threshold: 0.08, rootMargin: "0px 0px -40px 0px" })
    : null;

  const counterObserver = (!Motion.reduced && "IntersectionObserver" in window)
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { runCountUp(en.target); obs.unobserve(en.target); }
        });
      }, { threshold: 0.5 })
    : null;

  function runCountUp(el) {
    const finalText = el.dataset.final || el.textContent;
    const m = finalText.match(/^\s*([\d]+(?:\.[\d]+)?)\s*(.*)$/);
    if (!m) { el.textContent = finalText; return; }
    const num = parseFloat(m[1]);
    const dec = (m[1].split(".")[1] || "").length;
    const suffix = m[2];
    const dur = 950, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = (num * e).toFixed(dec) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function setupCounters(scope) {
    if (Motion.reduced || !counterObserver) return;
    scope.querySelectorAll(".about-stat-val, .rs-stat-val").forEach((el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      el.dataset.final = el.textContent.trim();
      el.textContent = "0";
      counterObserver.observe(el);
    });
  }

  function initTilt() {
    if (Motion.reduced || !Motion.fine || window.innerWidth <= 767) return;
    dom.mainContent.querySelectorAll(".proj-card, .quick-card, .thumb-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 6;
        const ry = (px - 0.5) * 8;
        card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  function initBadge() {
    const stage = document.getElementById("badge-stage");
    const asm = document.getElementById("lanyard-assembly");
    if (!stage || !asm) return;
    if (Motion.reduced || !Motion.fine || window.innerWidth <= 767) return;
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      asm.style.transform = `rotateX(${(-py * 13).toFixed(2)}deg) rotateY(${(px * 15).toFixed(2)}deg)`;
    });
    stage.addEventListener("mouseleave", () => { asm.style.transform = ""; });
  }

  function applyTrackAccent() {
    const t = getTrack();
    if (!t || !dom.mainContent) return;
    dom.mainContent.style.setProperty("--accent-a", t.accentFrom || "#1DB954");
    dom.mainContent.style.setProperty("--accent-b", t.accentTo   || "#0B3B24");
  }

  /* Audio-reactive EQ: real analyser when every track is same-origin
     (otherwise a MediaElementSource would silence remote audio),
     smooth animated fallback otherwise. */
  let analyser = null;
  let eqRafId = null;

  function allTracksLocal() {
    try {
      return DATA.tracks.every((t) => new URL(t.url, location.href).origin === location.origin);
    } catch { return false; }
  }

  function ensureAnalyser() {
    if (analyser || !allTracksLocal()) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      const ctx = new AC();
      const src = ctx.createMediaElementSource(audio);
      const an = ctx.createAnalyser();
      an.fftSize = 64;
      src.connect(an);
      an.connect(ctx.destination);
      analyser = an;
    } catch { analyser = null; }
    return analyser;
  }

  function startEqLoop() {
    if (Motion.reduced || eqRafId) return;
    ensureAnalyser();
    if (analyser && analyser.context.state === "suspended") analyser.context.resume();
    const buf = new Uint8Array(analyser ? analyser.frequencyBinCount : 0);
    const step = (ts) => {
      if (!state.isPlaying) {
        const bs = dom.eqMobile ? dom.eqMobile.children : [];
        for (let i = 0; i < bs.length; i++) bs[i].style.height = "";
        eqRafId = null;
        return;
      }
      const bars = dom.eqMobile ? dom.eqMobile.children : [];
      if (!bars.length) { eqRafId = requestAnimationFrame(step); return; }
      let levels;
      if (analyser) {
        analyser.getByteFrequencyData(buf);
        const n = buf.length;
        const bands = [[0.08, 0.3], [0.3, 0.55], [0.55, 0.85]];
        levels = bands.map(([a, b]) => {
          const s = Math.max(0, Math.floor(n * a)), e = Math.min(n, Math.ceil(n * b));
          let sum = 0;
          for (let j = s; j < e; j++) sum += buf[j];
          return sum / Math.max(1, e - s) / 255;
        });
      } else {
        const t = ts / 1000;
        levels = [0, 1, 2].map((i) =>
          Math.max(0, 0.35 + 0.3 * Math.sin(t * (2.6 + i * 0.8) + i * 1.9) + 0.2 * Math.sin(t * (5.2 + i * 1.3) + i))
        );
      }
      for (let i = 0; i < 3 && i < bars.length; i++) {
        bars[i].style.height = Math.max(4, Math.min(14, 4 + levels[i] * 10)).toFixed(1) + "px";
      }
      eqRafId = requestAnimationFrame(step);
    };
    eqRafId = requestAnimationFrame(step);
  }

  /* Post-render hook: reveals, counters, tilt, badge, accent */
  const REVEAL_SELECTORS = [
    ".greeting-row", ".display-label", ".badge-stage", ".quick-grid",
    ".featured-carousel", ".shelf-block", ".projects-grid", ".filter-pills",
    ".about-hero", ".about-stats-row", ".panel-card", ".tracklist-card",
    ".work-together-banner", ".proj-detail-hero", ".proj-actions",
    ".tech-stack", ".empty-state",
  ].join(", ");

  function afterRender() {
    applyTrackAccent();
    const blocks = dom.mainContent.querySelectorAll(REVEAL_SELECTORS);
    blocks.forEach((b, i) => {
      b.classList.add("rv");
      b.style.setProperty("--rv-d", Math.min(i * 60, 360) + "ms");
    });
    if (Motion.reduced) {
      dom.mainContent.querySelectorAll(".rv").forEach((b) => b.classList.add("rv-in"));
    } else if (revealObserver) {
      dom.mainContent.querySelectorAll(".rv:not(.rv-in)").forEach((b) => revealObserver.observe(b));
    }
    setupCounters(dom.mainContent);
    initTilt();
    initBadge();
  }

  /* ------------------------------------------------------------------
     BOOTSTRAP
  ------------------------------------------------------------------ */
  function init() {
    renderSidebarShell();
    renderRightSidebar("home");
    setupCounters(dom.rightSidebar);
    initFromHash();
    bindEvents();
    loadTrack(0, false);
    renderView();
  }

  init();
})();
