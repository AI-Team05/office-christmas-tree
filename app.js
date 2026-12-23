(() => {
  const cfg = window.CHRISTMAS_CONFIG || { tiers: {} };

  // ============================================================================
  // 1. PERSONALIZED LINK SUPPORT (?name=Priya or ?to=Priya)
  // ============================================================================
  const params = new URLSearchParams(window.location.search);
  const rawName = (params.get("name") || params.get("to") || "").trim();
  const personalName = rawName ? rawName.replace(/[<>]/g, "").slice(0, 40) : "";

  document.getElementById("welcome-company").textContent = cfg.companyName || "Our Office Family";
  document.getElementById("hero-company").textContent = cfg.companyName || "Our Office Family";
  document.getElementById("hero-subtitle").textContent =
    cfg.subheadline || "Tap any hanging bauble to read a holiday wish and fun fact.";

  if (personalName) {
    document.getElementById("welcome-title").textContent = `Merry Christmas, ${personalName}!`;
    document.getElementById("hero-title").textContent = `Merry Christmas, ${personalName}!`;
  } else {
    document.getElementById("hero-title").textContent = cfg.headline || "Merry Christmas & Happy New Year!";
  }

  // DOM References
  const welcomeCurtain = document.getElementById("welcome-curtain");
  const btnEnter = document.getElementById("btn-enter");
  const santaStage = document.getElementById("santa-stage");
  const fallingGift = document.getElementById("falling-gift");
  const mainScene = document.getElementById("main-scene");
  const treeStar = document.getElementById("tree-star");
  const treeTiersEl = document.getElementById("tree-tiers");
  const treeSearch = document.getElementById("tree-search");
  const searchEmpty = document.getElementById("search-empty");
  const btnSound = document.getElementById("btn-sound");
  const soundIcon = document.getElementById("sound-icon");
  const soundLabel = document.getElementById("sound-label");
  const btnReplay = document.getElementById("btn-replay");
  const btnSecretSanta = document.getElementById("btn-secret-santa");
  const elvesCountEl = document.getElementById("elves-count");

  // Modal & Toast References
  const wishModal = document.getElementById("wish-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalAvatarWrap = document.getElementById("modal-avatar-wrap");
  const modalTier = document.getElementById("modal-tier");
  const modalName = document.getElementById("modal-name");
  const modalRole = document.getElementById("modal-role");
  const modalWish = document.getElementById("modal-wish");
  const modalFunFact = document.getElementById("modal-funfact");
  const modalProfileLink = document.getElementById("modal-profile-link");

  const festiveToast = document.getElementById("festive-toast");
  const toastIcon = document.getElementById("toast-icon");
  const toastText = document.getElementById("toast-text");
  const toastClose = document.getElementById("toast-close");

  // ============================================================================
  // 2. WEB AUDIO API — SOFT CHIMES & SLEIGH BELLS
  // ============================================================================
  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }

  function playBellNote(freq, startTime, duration = 0.75, volume = 0.13) {
    if (!soundEnabled || !audioCtx) return;
    [1, 2, 2.756].forEach((mult, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq * mult, startTime);
      const peak = volume / (idx + 1);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(peak, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration / (idx * 0.4 + 1));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.04);
    });
  }

  function playSleighShake(startTime, duration = 0.16, volume = 0.05) {
    if (!soundEnabled || !audioCtx) return;
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 6200;
    filter.Q.value = 3.5;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(startTime);
  }

  function playSoftChime(freq = 783.99) {
    ensureAudio();
    if (!soundEnabled || !audioCtx) return;
    playBellNote(freq, audioCtx.currentTime, 0.7, 0.12);
  }

  function playStarChord() {
    ensureAudio();
    if (!soundEnabled || !audioCtx) return;
    const now = audioCtx.currentTime;
    playBellNote(523.25, now, 1.1, 0.12);
    playBellNote(659.25, now + 0.06, 1.1, 0.11);
    playBellNote(783.99, now + 0.12, 1.2, 0.11);
    playBellNote(1046.5, now + 0.18, 1.4, 0.13);
  }

  function playJingleBellsRingtone() {
    ensureAudio();
    if (!soundEnabled || !audioCtx) return;

    const now = audioCtx.currentTime + 0.05;
    const C5 = 523.25;
    const D5 = 587.33;
    const E5 = 659.25;
    const F5 = 698.46;
    const G5 = 783.99;

    // Classic Jingle Bells ringtone chorus
    const notes = [
      [E5, 0.00, 0.22], [E5, 0.24, 0.22], [E5, 0.48, 0.44],
      [E5, 0.96, 0.22], [E5, 1.20, 0.22], [E5, 1.44, 0.44],
      [E5, 1.92, 0.22], [G5, 2.16, 0.22], [C5, 2.40, 0.32], [D5, 2.74, 0.14], [E5, 2.90, 0.75],
      [F5, 3.76, 0.22], [F5, 4.00, 0.22], [F5, 4.24, 0.32], [F5, 4.58, 0.14],
      [F5, 4.74, 0.22], [E5, 4.98, 0.22], [E5, 5.22, 0.22], [E5, 5.46, 0.12], [E5, 5.60, 0.12],
      [E5, 5.74, 0.22], [D5, 5.98, 0.22], [D5, 6.22, 0.22], [E5, 6.46, 0.22],
      [D5, 6.70, 0.42], [G5, 7.16, 0.65]
    ];

    notes.forEach(([freq, offset, dur]) => {
      playBellNote(freq, now + offset, dur + 0.25, 0.15);
    });

    // Crisp sleigh-bell rhythm underneath
    for (let t = 0; t < 7.2; t += 0.48) {
      playSleighShake(now + t, 0.14, 0.04);
    }
  }

  // ============================================================================
  // 3. STARS, FAIRY LIGHTS & LAYERED SNOWFALL
  // ============================================================================
  function createStars() {
    const starsLayer = document.getElementById("stars-layer");
    for (let i = 0; i < 95; i++) {
      const dot = document.createElement("span");
      dot.className = "star-dot";
      const size = Math.random() * 2.5 + 1;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 68}%`;
      dot.style.setProperty("--dur", `${(Math.random() * 2.5 + 1.5).toFixed(2)}s`);
      dot.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
      starsLayer.appendChild(dot);
    }
  }

  function createFairyLights() {
    const container = document.getElementById("fairy-lights");
    const colors = ["#ef4444", "#fbbf24", "#22c55e", "#38bdf8", "#f472b6"];
    const count = Math.min(34, Math.max(16, Math.floor(window.innerWidth / 44)));
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement("span");
      bulb.className = "bulb";
      const color = colors[i % colors.length];
      bulb.style.background = color;
      bulb.style.boxShadow = `0 0 12px ${color}, 0 0 22px ${color}`;
      bulb.style.animationDelay = `${(i % 4) * 0.35}s`;
      container.appendChild(bulb);
    }
  }

  function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakes = Array.from({ length: 145 }, (_, idx) => {
      const depth = (idx % 3) + 1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: depth * 1.15 + Math.random() * 1.2,
        speedY: depth * 0.48 + Math.random() * 0.4,
        speedX: (Math.random() - 0.5) * 0.5 * depth,
        opacity: 0.25 + depth * 0.22
      };
    });

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.014) * 0.3;
        if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
        if (f.x > width + 5) f.x = -5;
        if (f.x < -5) f.x = width + 5;
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ============================================================================
  // 4. HANGING BAUBLES TREE & SEARCH FILTER
  // ============================================================================
  function getInitials(name) {
    return (name || "?")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join("");
  }

  function createAvatarContent(member) {
    const wrapper = document.createElement("div");
    wrapper.className = "ornament-avatar";
    if (member.image) {
      const img = document.createElement("img");
      img.src = member.image;
      img.alt = member.name;
      img.onerror = () => { wrapper.textContent = getInitials(member.name); };
      wrapper.appendChild(img);
    } else {
      wrapper.textContent = getInitials(member.name);
    }
    return wrapper;
  }

  function openWishModal(member, tierLabel) {
    playSoftChime(1046.5);
    modalAvatarWrap.innerHTML = "";
    if (member.image) {
      const img = document.createElement("img");
      img.src = member.image;
      img.alt = member.name;
      img.onerror = () => { modalAvatarWrap.textContent = getInitials(member.name); };
      modalAvatarWrap.appendChild(img);
    } else {
      modalAvatarWrap.textContent = getInitials(member.name);
    }

    modalTier.textContent = tierLabel;
    modalName.textContent = member.name;
    modalRole.textContent = member.role;
    modalWish.textContent = `“${member.wish || "Wishing you a joyful Christmas!"}”`;
    modalFunFact.textContent = member.funFact ? `✨ Fun fact: ${member.funFact}` : "";
    modalProfileLink.href = `person.html?member=${encodeURIComponent(member.slug || member.name)}`;
    wishModal.hidden = false;
  }

  function createMonkeyPeek() {
    const span = document.createElement("span");
    span.className = "monkey-peek";
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = `
      <svg viewBox="0 0 64 64" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
        <!-- Ears -->
        <circle cx="14" cy="34" r="8" fill="#7c4a2d" />
        <circle cx="14" cy="34" r="4.5" fill="#f3c6a5" />
        <circle cx="50" cy="34" r="8" fill="#7c4a2d" />
        <circle cx="50" cy="34" r="4.5" fill="#f3c6a5" />
        <!-- Head -->
        <circle cx="32" cy="36" r="18" fill="#7c4a2d" />
        <ellipse cx="32" cy="40" rx="13" ry="11" fill="#f3c6a5" />
        <!-- Eyes & Smile -->
        <circle cx="26" cy="33" r="2.4" fill="#1e1b18" />
        <circle cx="38" cy="33" r="2.4" fill="#1e1b18" />
        <path d="M26 42 Q32 47 38 42" stroke="#5c2d0c" stroke-width="2" fill="none" stroke-linecap="round" />
        <!-- Red Christmas Cap -->
        <path d="M16 25 Q32 4 48 25 Z" fill="#dc2626" />
        <rect x="14" y="22" width="36" height="6" rx="3" fill="#ffffff" />
        <circle cx="49" cy="11" r="4.5" fill="#ffffff" />
      </svg>
    `;
    return span;
  }

  function createBaubleCard(member, tierLabel, ribbonColor) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "ornament-card";
    if (ribbonColor) {
      card.style.setProperty("--ribbon-color", ribbonColor);
    }
    card.dataset.searchText = `${member.name} ${member.role} ${tierLabel}`.toLowerCase();
    card.appendChild(createAvatarContent(member));

    const nameEl = document.createElement("div");
    nameEl.className = "ornament-name";
    nameEl.textContent = member.name;

    const roleEl = document.createElement("div");
    roleEl.className = "ornament-role";
    roleEl.textContent = member.role;

    card.appendChild(nameEl);
    card.appendChild(roleEl);
    card.appendChild(createMonkeyPeek());
    card.addEventListener("click", () => openWishModal(member, tierLabel));
    return card;
  }

  function renderTree() {
    treeTiersEl.innerHTML = "";
    const order = ["ceo", "tl", "management", "team"];

    order.forEach((tierKey) => {
      const tier = cfg.tiers?.[tierKey];
      if (!tier) return;
      const hasMembers = Array.isArray(tier.members) && tier.members.length > 0;
      const hasSubgroups = Array.isArray(tier.subgroups) && tier.subgroups.length > 0;
      if (!hasMembers && !hasSubgroups) return;

      const block = document.createElement("div");
      block.className = `tier-block tier-${tierKey}`;
      block.dataset.tier = tierKey;
      block.style.setProperty("--ribbon-color", tier.ribbonColor || "#fbbf24");

      const label = document.createElement("div");
      label.className = "tier-label";
      label.textContent = tier.label || tierKey.toUpperCase();
      block.appendChild(label);

      if (hasSubgroups) {
        const subgroupsWrap = document.createElement("div");
        subgroupsWrap.className = "subgroups-wrap";

        tier.subgroups.forEach((sub) => {
          const subEl = document.createElement("div");
          subEl.className = "subgroup-block";
          subEl.style.setProperty("--ribbon-color", sub.ribbonColor || tier.ribbonColor || "#10b981");

          const subLabel = document.createElement("div");
          subLabel.className = "subgroup-label";
          subLabel.textContent = sub.label;
          subEl.appendChild(subLabel);

          const grid = document.createElement("div");
          grid.className = "tier-members";
          (sub.members || []).forEach((member) => {
            grid.appendChild(createBaubleCard(member, `${tier.label} • ${sub.label}`, sub.ribbonColor));
          });
          subEl.appendChild(grid);
          subgroupsWrap.appendChild(subEl);
        });

        block.appendChild(subgroupsWrap);
      } else {
        const grid = document.createElement("div");
        grid.className = "tier-members";
        tier.members.forEach((member) => {
          grid.appendChild(createBaubleCard(member, tier.label || tierKey, tier.ribbonColor));
        });
        block.appendChild(grid);
      }

      treeTiersEl.appendChild(block);
    });
  }

  treeSearch.addEventListener("input", () => {
    const query = treeSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    document.querySelectorAll(".tier-block").forEach((block) => {
      let tierVisible = 0;
      block.querySelectorAll(".ornament-card").forEach((card) => {
        const match = !query || card.dataset.searchText.includes(query);
        card.classList.toggle("is-hidden-by-search", !match);
        if (match) {
          tierVisible++;
          visibleCount++;
        }
      });
      block.querySelectorAll(".subgroup-block").forEach((sub) => {
        const subHasVisible = sub.querySelectorAll(".ornament-card:not(.is-hidden-by-search)").length > 0;
        sub.style.display = subHasVisible ? "" : "none";
      });
      block.style.display = tierVisible > 0 ? "" : "none";
    });
    searchEmpty.hidden = visibleCount > 0;
  });

  // ============================================================================
  // 5. OPENING CHOREOGRAPHY: SANTA -> GIFT DROP -> GROW TREE -> BOTTOM-TO-TOP
  // ============================================================================
  let sequenceTimers = [];

  function clearSequenceTimers() {
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function runChristmasSequence() {
    clearSequenceTimers();
    welcomeCurtain.classList.add("is-hidden");
    mainScene.classList.remove("is-revealed");
    treeStar.classList.remove("is-lit");
    document.querySelectorAll(".tier-block").forEach((el) => el.classList.remove("is-lit"));

    santaStage.classList.remove("is-active");
    fallingGift.classList.remove("is-dropping");
    void santaStage.offsetWidth;

    // 1. Santa crosses the clouds + Jingle Bells ringtone
    santaStage.classList.add("is-active");
    playJingleBellsRingtone();

    // 2. Santa drops the gift
    sequenceTimers.push(
      setTimeout(() => {
        fallingGift.classList.add("is-dropping");
        playSoftChime(659.25);
      }, 1700)
    );

    // 3. Gift grows into the tree
    sequenceTimers.push(
      setTimeout(() => {
        mainScene.classList.add("is-revealed");
      }, 3300)
    );

    // 4. Light the tree from bottom to top with soft chimes
    const bottomToTop = [
      { key: "team", delay: 3900, freq: 523.25 },
      { key: "management", delay: 4550, freq: 659.25 },
      { key: "tl", delay: 5200, freq: 783.99 },
      { key: "ceo", delay: 5850, freq: 1046.5, star: true }
    ];

    bottomToTop.forEach((step) => {
      sequenceTimers.push(
        setTimeout(() => {
          const block = document.querySelector(`.tier-block[data-tier="${step.key}"]`);
          if (block) block.classList.add("is-lit");
          if (step.star) {
            treeStar.classList.add("is-lit");
            playStarChord();
          } else {
            playSoftChime(step.freq);
          }
        }, step.delay)
      );
    });

    sequenceTimers.push(
      setTimeout(() => {
        santaStage.classList.remove("is-active");
        fallingGift.classList.remove("is-dropping");
      }, 6500)
    );
  }

  // ============================================================================
  // 6. SECRET SANTA, HIDDEN ELVES & TOAST
  // ============================================================================
  let toastTimer = null;
  let lastSecretIdx = -1;

  function showToast(icon, text) {
    clearTimeout(toastTimer);
    toastIcon.textContent = icon;
    toastText.textContent = text;
    festiveToast.hidden = false;
    toastTimer = setTimeout(() => { festiveToast.hidden = true; }, 6000);
  }

  toastClose.addEventListener("click", () => { festiveToast.hidden = true; });

  btnSecretSanta.addEventListener("click", () => {
    const list = cfg.secretSantaMessages || ["Merry Christmas from Secret Santa!"];
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1 && idx === lastSecretIdx) idx = (idx + 1) % list.length;
    lastSecretIdx = idx;
    playSoftChime(880);
    showToast("🎅", list[idx]);
  });

  const foundElves = new Set();
  document.querySelectorAll(".hidden-elf").forEach((elfBtn) => {
    elfBtn.addEventListener("click", () => {
      const id = elfBtn.dataset.elf;
      if (foundElves.has(id)) return;
      foundElves.add(id);
      elfBtn.classList.add("is-found");
      elvesCountEl.textContent = String(foundElves.size);
      playSoftChime(987.77);
      if (foundElves.size === 5) {
        playStarChord();
        launchFireworksBurst();
        showToast("🧝🎉", "You found all 5 hidden elves! Santa's workshop salutes you!");
      } else {
        showToast("🧝", `Nice catch! You found elf #${foundElves.size} of 5!`);
      }
    });
  });

  // ============================================================================
  // 7. WISH WALL (LocalStorage + Optional Supabase / Firebase)
  // ============================================================================
  const wishForm = document.getElementById("wish-form");
  const wishAuthorInput = document.getElementById("wish-author");
  const wishTextInput = document.getElementById("wish-text");
  const wishWallGrid = document.getElementById("wish-wall-grid");
  const dbModeBadge = document.getElementById("db-mode-badge");

  const LOCAL_WISHES_KEY = "office_christmas_wishes_v1";
  const DEFAULT_WISHES = [
    { author: "Alex (CEO)", text: "Proud of everything we built together in 2026. Happy Holidays!" },
    { author: "Priya", text: "Wishing everyone warm cocoa, restful days, and a bright 2027!" }
  ];

  function getWishProvider() {
    const ww = cfg.wishWall || {};
    if (ww.provider === "supabase" && ww.supabaseUrl && ww.supabaseAnonKey) return "supabase";
    if (ww.provider === "firebase" && ww.firebaseDbUrl) return "firebase";
    return "local";
  }

  async function loadWishes() {
    const provider = getWishProvider();
    dbModeBadge.textContent =
      provider === "supabase" ? "Supabase Live" : provider === "firebase" ? "Firebase Live" : "Local Mode";

    try {
      if (provider === "supabase") {
        const { supabaseUrl, supabaseAnonKey, supabaseTable = "wishes" } = cfg.wishWall;
        const res = await fetch(`${supabaseUrl}/rest/v1/${supabaseTable}?select=author,text&order=created_at.desc&limit=30`, {
          headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` }
        });
        if (res.ok) return await res.json();
      } else if (provider === "firebase") {
        const { firebaseDbUrl } = cfg.wishWall;
        const res = await fetch(`${firebaseDbUrl.replace(/\/$/, "")}/wishes.json`);
        if (res.ok) {
          const data = await res.json();
          if (data) return Object.values(data).reverse();
        }
      }
    } catch (_) {
      // Fall back to local storage if network request fails
    }

    const saved = localStorage.getItem(LOCAL_WISHES_KEY);
    if (saved) {
      try { return JSON.parse(saved); } catch (_) {}
    }
    localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(DEFAULT_WISHES));
    return DEFAULT_WISHES;
  }

  async function saveWish(author, text) {
    const provider = getWishProvider();
    const entry = { author, text };

    if (provider === "supabase") {
      const { supabaseUrl, supabaseAnonKey, supabaseTable = "wishes" } = cfg.wishWall;
      await fetch(`${supabaseUrl}/rest/v1/${supabaseTable}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`
        },
        body: JSON.stringify(entry)
      });
      return;
    }

    if (provider === "firebase") {
      const { firebaseDbUrl } = cfg.wishWall;
      await fetch(`${firebaseDbUrl.replace(/\/$/, "")}/wishes.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      });
      return;
    }

    const current = await loadWishes();
    current.unshift(entry);
    localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(current.slice(0, 40)));
  }

  async function renderWishWall() {
    const wishes = await loadWishes();
    wishWallGrid.innerHTML = "";
    wishes.forEach((w) => {
      const card = document.createElement("div");
      card.className = "wish-card";
      const p = document.createElement("p");
      p.textContent = w.text;
      const small = document.createElement("small");
      small.textContent = `— ${w.author}`;
      card.appendChild(p);
      card.appendChild(small);
      wishWallGrid.appendChild(card);
    });
  }

  wishForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const author = wishAuthorInput.value.trim();
    const text = wishTextInput.value.trim();
    if (!author || !text) return;
    await saveWish(author, text);
    wishTextInput.value = "";
    playSoftChime(880);
    await renderWishWall();
  });

  // ============================================================================
  // 8. FINALE: TEAM PHOTO, 2027 COUNTDOWN & FIREWORKS
  // ============================================================================
  function renderTeamPhoto() {
    const frame = document.getElementById("team-photo-frame");
    const caption = document.getElementById("team-photo-caption");
    const tp = cfg.teamPhoto || {};
    caption.textContent = tp.caption || "Our Amazing Office Crew — Cheers to 2027!";

    if (tp.image) {
      const img = document.createElement("img");
      img.src = tp.image;
      img.alt = "Office Team Photo";
      frame.appendChild(img);
    } else {
      frame.innerHTML = `
        <div class="team-photo-placeholder">
          <div class="emoji-row">🎄📸🥂✨</div>
          <p>Add your group photo to <code>images/team-photo.jpg</code> and set <code>teamPhoto.image</code> in <code>team-data.js</code>!</p>
        </div>
      `;
    }
  }

  function updateCountdown2027() {
    const target = new Date("2027-01-01T00:00:00").getTime();
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
  }

  // Fireworks Particle Canvas
  const fwCanvas = document.getElementById("fireworks-canvas");
  const fwCtx = fwCanvas.getContext("2d");
  let fwWidth = (fwCanvas.width = window.innerWidth);
  let fwHeight = (fwCanvas.height = window.innerHeight);
  let fwParticles = [];
  let fwRunning = false;

  window.addEventListener("resize", () => {
    fwWidth = fwCanvas.width = window.innerWidth;
    fwHeight = fwCanvas.height = window.innerHeight;
  });

  function spawnFirework(cx, cy) {
    const palette = ["#fbbf24", "#ef4444", "#22c55e", "#38bdf8", "#f472b6", "#ffffff"];
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48;
      const speed = Math.random() * 4.5 + 1.8;
      fwParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color
      });
    }
  }

  function animateFireworks() {
    if (fwParticles.length === 0) {
      fwCtx.clearRect(0, 0, fwWidth, fwHeight);
      fwRunning = false;
      return;
    }
    fwRunning = true;
    fwCtx.clearRect(0, 0, fwWidth, fwHeight);
    fwParticles = fwParticles.filter((p) => p.alpha > 0.03);
    for (const p of fwParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.alpha *= 0.965;
      fwCtx.globalAlpha = p.alpha;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
      fwCtx.fill();
    }
    fwCtx.globalAlpha = 1;
    requestAnimationFrame(animateFireworks);
  }

  function launchFireworksBurst() {
    playStarChord();
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        spawnFirework(
          fwWidth * (0.2 + Math.random() * 0.6),
          fwHeight * (0.18 + Math.random() * 0.35)
        );
        if (!fwRunning) animateFireworks();
      }, i * 260);
    }
  }

  document.getElementById("btn-fireworks").addEventListener("click", launchFireworksBurst);

  // ============================================================================
  // 9. CONTROLS & INIT
  // ============================================================================
  btnEnter.addEventListener("click", runChristmasSequence);
  btnReplay.addEventListener("click", runChristmasSequence);

  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    soundLabel.textContent = soundEnabled ? "Sound On" : "Sound Off";
    if (soundEnabled) playJingleBellsRingtone();
  });

  modalBackdrop.addEventListener("click", () => { wishModal.hidden = true; });
  modalClose.addEventListener("click", () => { wishModal.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !wishModal.hidden) wishModal.hidden = true;
  });

  createStars();
  createFairyLights();
  initSnowfall();
  renderTree();
  renderWishWall();
  renderTeamPhoto();
  updateCountdown2027();
  setInterval(updateCountdown2027, 1000);

  if (params.get("skip") === "1") {
    welcomeCurtain.classList.add("is-hidden");
    mainScene.classList.add("is-revealed");
    treeStar.classList.add("is-lit");
    document.querySelectorAll(".tier-block").forEach((el) => el.classList.add("is-lit"));
  }
})();
