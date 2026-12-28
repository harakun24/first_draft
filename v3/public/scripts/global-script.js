const pendingRequests = {};

const youtubeVideos = {
  "bab-1-media-1": "-0h2z_4cY0I",
  "bab-1-media-4": "YYBKeaDYFDA",
  "bab-1-media-5": "H5OKrdUvTYg",
  "bab-2-media-1": "jQJkHcSewI4",
  "bab-2-media-2": "fB8uzzn00pM",
  "bab-2-media-3": "KCEPmdD7Z-M",
  "bab-2-media-4": "wINV4eM32KU",
  "bab-2-media-5": "4XhacFzeb3w",
  "bab-3-media-1": "t3pjBPl0T9k",
  "bab-3-media-2": {
    "Drama Mager": "dqmvi9onOps",
    "Drama Antigone": "niKL2tkM654",
  },
  "bab-3-media-5": "QroKSPH29fk",
  "bab-4-media-1": "_oNJRCB5kxY",
  "bab-4-media-2": "emZbxgH9U8M",
  "bab-4-media-3": "MpHQ0gMlpaI",
  "bab-4-media-4": "sJBDGNwQbs8",
};

function sanitizeSvg(svgText) {
  return svgText
    .replace(/<!--\s*Code injected by live-server\s*-->[\s\S]*?<script[\s\S]*?<\/script>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "");
}

function fillIcon(el) {
  const path = el.dataset.icon;
  if (!path) return;

  const cachedSvg = sessionStorage.getItem(path);
  if (cachedSvg) {
    el.innerHTML = sanitizeSvg(cachedSvg);
    clean();
    return;
  }

  if (!pendingRequests[path]) {
    pendingRequests[path] = fetch(path)
      .then(res => res.text())
      .then(res => {
        const cleaned = sanitizeSvg(res);
        sessionStorage.setItem(path, cleaned);
        delete pendingRequests[path];
        return cleaned;
      });
  }

  pendingRequests[path].then(cleaned => {
    el.innerHTML = cleaned;
    clean();
  });
  function clean() {
    el.querySelectorAll("script").forEach(s => s.remove());
    el.querySelector("svg")?.removeAttribute("width");
    el.querySelector("svg")?.removeAttribute("height");
  }
}

let player;
const store = {
  set: (key, val) => {
    localStorage.setItem(key, JSON.stringify(val))
  },
  get: (key) => {
    return JSON.parse(localStorage.getItem(key)) || null
  },
  add: (key, val) => {
    const old = store.get(key);

    if (!old) return store.set(key, val);

    if (typeof old === 'object') {
      store.set(key, Array.isArray(old) ? [...old, ...val] : { ...old, ...val })
    }
    else
      store.set(key, val)
  },
  delete: (key) => {
    localStorage.removeItem(key);
  },
  clean: () => localStorage.clear()


}

document.querySelector(".header").insertAdjacentHTML("beforebegin", `
 <div class="daftar-menu" popover>
  <div class="menu-header">
    <h3>DAFTAR MENU</h3>
    <div class="close-btn pointer" onclick="toggleMenu()" title="Tutup Menu">
      <div data-icon="../../public/feather/x.svg"></div>
    </div>
  </div>

  <div class="link-group">
    <div class="links">
      <!-- Beranda -->
      <div class="title pointer" data-link="0" onclick="toggleLink(event)">
        <p>Beranda</p>
        <div data-icon="../../public/feather/home.svg"></div>
      </div>

      <!-- BAB I -->
      <div class="link-parent pointer" data-target="bab1" data-state="close" onclick="toggleLink(event)">
        <p>
          <strong>Bab I</strong><br />
          <span>Menulis Surat Lamaran Kerja dan Daftar Riwayat Hidup yang Mengesankan</span>
        </p>
        <div class="icon-arrow" data-icon="../../public/feather/chevron-down.svg"></div>
        <div class="icon-arrow hide" data-icon="../../public/feather/chevron-up.svg"></div>
      </div>
      <!-- Media Group Bab I -->
      <div class="link-child pointer" data-label="bab1" data-link="1">
        <p><strong>Media 1</strong><br /><span>Menulis Surat Lamaran Kerja & Daftar Riwayat Hidup</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab1" data-link="2">
        <p><strong>Media 4</strong><br /><span>Menulis Surat Lamaran Kerja Efektif & Mendesain CV Digital</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab1" data-link="3">
        <p><strong>Media 5</strong><br /><span>Simulasi Wawancara Kerja</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>

      <!-- BAB II -->
      <div class="link-parent pointer" data-target="bab2" data-state="close" onclick="toggleLink(event)">
        <p>
          <strong>Bab II</strong><br />
          <span>Layar Kecil, Pikiran Besar: Literasi dari Film Pendek</span>
        </p>
        <div class="icon-arrow" data-icon="../../public/feather/chevron-down.svg"></div>
        <div class="icon-arrow hide" data-icon="../../public/feather/chevron-up.svg"></div>
      </div>
      <!-- Media Group Bab II -->
      <div class="link-child pointer" data-label="bab2" data-link="4">
        <p><strong>Media 1</strong><br /><span>Apersepsi Film Pendek</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab2" data-link="5">
        <p><strong>Media 2</strong><br /><span>Menyimak Kritis Film Pendek</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab2" data-link="6">
        <p><strong>Media 3</strong><br /><span>Ekranisasi & Simulator Storyboard Sederhana</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab2" data-link="7">
        <p><strong>Media 4</strong><br /><span>Manajemen dan Alur Produksi Film Pendek</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab2" data-link="8">
        <p><strong>Media 5</strong><br /><span>Publikasi Karya Film Pendek</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>

      <!-- BAB III -->
      <div class="link-parent pointer" data-target="bab3" data-state="close" onclick="toggleLink(event)">
        <p>
          <strong>Bab III</strong><br />
          <span>Menelusuri Realitas Sosial melalui Drama Indonesia dan Dunia</span>
        </p>
        <div class="icon-arrow" data-icon="../../public/feather/chevron-down.svg"></div>
        <div class="icon-arrow hide" data-icon="../../public/feather/chevron-up.svg"></div>
      </div>
      <!-- Media Group Bab III -->
      <div class="link-child pointer" data-label="bab3" data-link="9">
        <p><strong>Media 1</strong><br /><span>Siap-Siap Belajar & Ayo Mengingat Kembali</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab3" data-link="10">
        <p><strong>Media 2</strong><br /><span>H5P Menyimak Kritis Video Drama</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab3" data-link="11">
        <p><strong>Media 3</strong><br /><span>Anatomi Bagian-Bagian Naskah Drama</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab3" data-link="12">
        <p><strong>Media 4</strong><br /><span>Eksplorasi Unsur Pementasan Drama</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab3" data-link="13">
        <p><strong>Media 5</strong><br /><span>Desain Poster dan Promosi Drama</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>

      <!-- BAB IV -->
      <div class="link-parent pointer" data-target="bab4" data-state="close" onclick="toggleLink(event)">
        <p>
          <strong>Bab IV</strong><br />
          <span>Mengeksplorasi Khazanah Budaya Nusantara melalui Feature Berbasis Digital</span>
        </p>
        <div class="icon-arrow" data-icon="../../public/feather/chevron-down.svg"></div>
        <div class="icon-arrow hide" data-icon="../../public/feather/chevron-up.svg"></div>
      </div>
      <!-- Media Group Bab IV -->
      <div class="link-child pointer" data-label="bab4" data-link="14">
        <p><strong>Media 1</strong><br /><span>Apersepsi & Pemetaan Informasi Budaya</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab4" data-link="15">
        <p><strong>Media 2</strong><br /><span>Menyusun Draf Teks Feature</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab4" data-link="16">
        <p><strong>Media 3</strong><br /><span>Sunting Teks & Integrasi Media Digital</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab4" data-link="17">
        <p><strong>Media 4</strong><br /><span>Menyiapkan Presentasi & Publikasi</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>
      <div class="link-child pointer" data-label="bab4" data-link="18">
        <p><strong>Media 5</strong><br /><span>Game Refleksi Penutup</span></p>
        <div data-icon="../../public/feather/chevron-right.svg"></div>
      </div>

    </div>
  </div>
</div>
`)

document.querySelectorAll("[data-icon]").forEach(el => {

  fillIcon(el);
});

const observer = new MutationObserver(m => {
  for (const mm of m) {
    for (const n of mm.addedNodes) {
      if (n.nodeType !== Node.ELEMENT_NODE) continue;
      if (n.matches("[data-icon]")) {
        fillIcon(n);
      }
      if (n.matches("[data-link]")) {
        navigate(n);
      }
      n.querySelectorAll("[data-icon]").forEach(el => {

        fillIcon(el);
      }
      )
      n.querySelectorAll("[data-link]").forEach(navigate)
    }
  }
})

observer.observe(document.body, { childList: true, subtree: true });

function initSegmenTabs() {
  const mobileMq = window.matchMedia("(max-width: 900px)");

  document.querySelectorAll(".segmen-tab").forEach(tab => {
    if (tab.dataset.segmenReady) return;
    tab.dataset.segmenReady = "true";

    const titleEl = tab.querySelector(".nav-title, :scope > b");
    const titleText = titleEl?.textContent.trim() || "Daftar Segmen";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "segmen-toggle";
    toggleBtn.innerHTML = `
      <span class="segmen-toggle-meta">
        <span class="segmen-toggle-title"></span>
        <span class="segmen-toggle-current"></span>
      </span>
      <span class="segmen-toggle-action">
        <span class="segmen-toggle-label">Buka</span>
        <span class="segmen-toggle-icon" data-icon="../../public/feather/chevron-down.svg"></span>
      </span>
    `;
    toggleBtn.querySelector(".segmen-toggle-title").textContent = titleText;

    const currentEl = toggleBtn.querySelector(".segmen-toggle-current");
    const labelEl = toggleBtn.querySelector(".segmen-toggle-label");

    const syncActiveLabel = () => {
      const activeSeg = tab.querySelector(".segmen.active");
      const activeText = activeSeg?.querySelector("span")?.textContent.trim()
        || activeSeg?.textContent.trim()
        || "";
      if (currentEl.textContent !== activeText) {
        currentEl.textContent = activeText;
      }
    };

    const setMinimized = (minimized) => {
      tab.classList.toggle("is-minimized", minimized);
      toggleBtn.setAttribute("aria-expanded", String(!minimized));
      labelEl.textContent = minimized ? "Buka" : "Tutup";
    };

    toggleBtn.addEventListener("click", () => {
      setMinimized(!tab.classList.contains("is-minimized"));
    });

    tab.prepend(toggleBtn);
    setMinimized(true);
    syncActiveLabel();

    const segmenObserver = new MutationObserver((mutations) => {
      const hasRelevantChange = mutations.some(m => !toggleBtn.contains(m.target));
      if (hasRelevantChange) syncActiveLabel();
    });
    segmenObserver.observe(tab, {
      attributes: true,
      attributeFilter: ["class"],
      subtree: true,
    });

    const handleViewportChange = (e) => {
      if (e.matches) {
        setMinimized(true);
      }
    };
    if (typeof mobileMq.addEventListener === "function") {
      mobileMq.addEventListener("change", handleViewportChange);
    } else if (typeof mobileMq.addListener === "function") {
      mobileMq.addListener(handleViewportChange);
    }
  });
}

initSegmenTabs();

const placeholder = document.querySelector(".title-page");
placeholder.querySelector("h4").textContent = document.title.split(" | ")[0];
placeholder.querySelector("p ").textContent = document.title.split(" | ")[1];

// menu.showPopover();
const menu = document.querySelector(".daftar-menu");

function toggleMenu() {
  menu.togglePopover();
}
// toggleMenu();

function toggleLink(e) {
  const target = e.currentTarget.dataset.target;
  const state = e.currentTarget.dataset.state;
  if (state == "close") {
    const prevLink = document.querySelector(".links .link.active");
    if (prevLink) {

      prevLink.classList.remove("active");
      prevLink.setAttribute("data-state", "close");
      prevLink.querySelectorAll("[data-icon]").forEach(el => {
        el.classList.toggle("hide");
      })
    }
    e.currentTarget.classList.add("active");
    document.querySelectorAll(`.links [data-label]`)?.forEach(el => {
      el.classList.remove("open");
    })
    document.querySelectorAll(`.links [data-label="${target}"]`).forEach(el => {
      el.classList.add("open");
    })
    e.currentTarget.setAttribute("data-state", "open");
  }
  else if (state == "open") {
    e.currentTarget.classList.remove("active");
    document.querySelectorAll(`.links [data-label="${target}"]`).forEach(el => {
      el.classList.remove("open");
      e.currentTarget.setAttribute("data-state", "close");
    })
  }
  e.currentTarget.querySelectorAll("[data-icon]").forEach(el => {
    el.classList.toggle("hide");
  })
}

const route = ["beranda", "bab-1-media-1", "bab-1-media-4", "bab-1-media-5", "bab-2-media-1", "bab-2-media-2", "bab-2-media-3", "bab-2-media-4", "bab-2-media-5", "bab-3-media-1", "bab-3-media-2", "bab-3-media-3", "bab-3-media-4", "bab-3-media-5", "bab-4-media-1", "bab-4-media-2", "bab-4-media-3", "bab-4-media-4", "bab-4-media-5",];


function extractYouTubeId(input) {
  if (!input || typeof input !== "string") return "";
  const trimmed = input.trim();
  if (!trimmed) return "";

  if (!trimmed.includes("://") && !trimmed.includes("/") && !trimmed.includes("?")) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }
    const vParam = url.searchParams.get("v");
    if (vParam) return vParam;

    const parts = url.pathname.split("/").filter(Boolean);
    const markerIndex = parts.findIndex(p => ["embed", "shorts", "live", "v"].includes(p));
    if (markerIndex !== -1 && parts[markerIndex + 1]) {
      return parts[markerIndex + 1];
    }
  } catch {
    // Abaikan error parsing URL dan coba fallback regex
  }

  const match = trimmed.match(/(?:youtu\.be\/|v=|\/(?:embed|shorts|live|v)\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : trimmed;
}

function getYouTubeId(pageKey, subKey = null) {
  const entry = youtubeVideos[pageKey];
  if (!entry) return "";

  if (typeof entry === "object") {
    const resolvedKey = typeof subKey === "function" ? subKey() : subKey;
    return resolvedKey ? extractYouTubeId(entry[resolvedKey]) : "";
  }

  return extractYouTubeId(entry);
}

function initYouTubePlayer(pageKey, options = {}) {
  const {
    elementId = "player",
    subKey = null,
    width,
    height,
    playerVars,
    events,
    onUnavailable,
  } = options;

  const createPlayer = () => {
    if (player) return;
    if (!window.YT || !YT.Player) {
      if (typeof onUnavailable === "function") onUnavailable();
      return;
    }

    const container = document.getElementById(elementId);
    if (!container) {
      console.error(`YouTube player container #${elementId} tidak ditemukan.`);
      if (typeof onUnavailable === "function") onUnavailable();
      return;
    }

    // #player selalu menjadi wadah responsif. API hanya menerima target di dalamnya.
    container.classList.add("youtube-player-container");
    const containerStyle = window.getComputedStyle(container);
    if (containerStyle.position === "static") {
      container.style.position = "relative";
    }

    // Jangan mengukur elemen ketika masih tersembunyi atau layout belum selesai.
    const ensureContainerSize = () => {
      const rect = container.getBoundingClientRect();

      // YouTube requires a viewport of at least 200 x 200 CSS pixels.
      if (rect.width < 200) container.style.minWidth = "200px";
      if (rect.height < 200) container.style.minHeight = "200px";

      if (rect.width <= 0 || rect.height <= 0) {
        if (!container.style.aspectRatio) {
          container.style.aspectRatio = "16 / 9";
        }
        if (!container.style.minHeight) {
          container.style.minHeight = "200px";
        }
      }

      return container.getBoundingClientRect();
    };

    ensureContainerSize();

    let target = container.querySelector(":scope > .youtube-player-target");
    if (!target) {
      target = document.createElement("div");
      target.className = "youtube-player-target";
      container.appendChild(target);
    }

    const getContainerDimensions = () => {
      const rect = container.getBoundingClientRect();
      const measuredWidth = Math.round(rect.width);
      const measuredHeight = Math.round(rect.height);
      if (measuredWidth <= 0 || measuredHeight <= 0) return null;
      return {
        width: Math.max(200, measuredWidth),
        height: Math.max(200, measuredHeight),
      };
    };

    const initialSize = getContainerDimensions();
    const toDimension = (value, fallback) => {
      const numericValue = Number(value);
      return Number.isFinite(numericValue) && numericValue > 0
        ? Math.round(numericValue)
        : fallback;
    };

    const userOnReady = events?.onReady;
    const configuredEvents = {
      ...(events || {}),
      onReady(event) {
        const syncPlayerSize = () => {
          const size = getContainerDimensions();
          if (!size) return;

          // setSize memperbarui atribut dimensi milik YouTube IFrame API.
          if (player && typeof player.setSize === "function") {
            player.setSize(size.width, size.height);
          }

          // Paksa iframe sebenarnya mengisi wadah, bukan hanya target placeholder.
          const iframe = player?.getIframe?.() || container.querySelector("iframe");
          if (iframe) {
            iframe.style.setProperty("display", "block", "important");
            iframe.style.setProperty("position", "absolute", "important");
            iframe.style.setProperty("top", "0", "important");
            iframe.style.setProperty("left", "0", "important");
            iframe.style.setProperty("width", `${size.width}px`, "important");
            iframe.style.setProperty("height", `${size.height}px`, "important");
            iframe.style.setProperty("max-width", "none", "important");
            iframe.style.setProperty("max-height", "none", "important");
            iframe.style.setProperty("border", "0", "important");
          }
        };

        // Sinkronkan setelah iframe tersedia dan setiap kali wadah berubah ukuran.
        syncPlayerSize();
        requestAnimationFrame(syncPlayerSize);
        requestAnimationFrame(() => requestAnimationFrame(syncPlayerSize));

        if (typeof ResizeObserver === "function") {
          if (container.__youtubePlayerResizeObserver) {
            container.__youtubePlayerResizeObserver.disconnect();
          }
          const resizeObserver = new ResizeObserver(syncPlayerSize);
          resizeObserver.observe(container);
          container.__youtubePlayerResizeObserver = resizeObserver;
        } else {
          window.addEventListener("resize", syncPlayerSize, { passive: true });
          window.addEventListener("orientationchange", syncPlayerSize, { passive: true });
        }

        if (typeof userOnReady === "function") {
          userOnReady.call(this, event);
        }
      },
    };

    const config = {
      videoId: getYouTubeId(pageKey, subKey),
      width: toDimension(width, initialSize?.width || 640),
      height: toDimension(height, initialSize?.height || 360),
      events: configuredEvents,
    };
    if (playerVars) config.playerVars = playerVars;

    player = new YT.Player(target, config);
  };

  window.onYouTubeIframeAPIReady = createPlayer;

  if (window.YT && typeof window.YT.ready === "function") {
    window.YT.ready(createPlayer);
  }
}

function navigate(el) {
  el.addEventListener("click", () => window.open("../" + route[el.dataset.link], "_blank"))
}
document.querySelectorAll("[data-link]").forEach(el => navigate(el));

function getDate() {
  const date = new Date();

  const hari = date.toLocaleDateString("id-ID", { weekday: "long" });

  const tanggal = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })

  return `${hari}, ${tanggal}`
}

function initMobileVideoGuide() {
  if (/bab-4-media-[2-5]/.test(window.location.pathname)) return;

  const playerEl = document.getElementById("player");
  const segmenTab = document.querySelector(".segmen-tab");
  if (!playerEl || !segmenTab) return;

  const videoArea = playerEl.closest(".area.video");
  if (videoArea && videoArea.querySelector(".action-footer, .mobile-video-guide")) {
    return;
  }
  if (!videoArea && playerEl.parentElement?.querySelector(".mobile-video-guide")) {
    return;
  }

  const formatTime = (sec) => {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  const pageTitle = document.querySelector(".title-page p")?.textContent.trim()
    || "Simak video pengantar berikut sebelum melanjutkan ke tahap berikutnya.";

  const guide = document.createElement("div");
  guide.className = "mobile-video-guide";

  const header = document.createElement("div");
  header.className = "mvg-header";
  header.innerHTML = `
    <span class="mvg-tag">Panduan Menonton</span>
    <h4>Materi Video</h4>
    <p></p>
  `;
  header.querySelector("p").textContent = pageTitle;
  guide.appendChild(header);

  const timeSegmens = Array.from(segmenTab.querySelectorAll(".segmen[data-time]"));
  const jumpSegmens = Array.from(segmenTab.querySelectorAll(".segmen[data-jump]"));
  const nextBtn = segmenTab.querySelector(".next");

  if (timeSegmens.length > 0) {
    const chips = document.createElement("div");
    chips.className = "mvg-chips";

    const chipMap = [];
    timeSegmens.forEach(seg => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mvg-chip";
      const label = seg.querySelector("span")?.textContent.trim() || seg.textContent.trim();

      const labelSpan = document.createElement("span");
      labelSpan.textContent = label;
      const timeSpan = document.createElement("span");
      timeSpan.className = "mvg-time";
      timeSpan.textContent = formatTime(seg.dataset.time);

      btn.append(labelSpan, timeSpan);
      btn.addEventListener("click", () => seg.click());
      chips.appendChild(btn);
      chipMap.push({ seg, btn });
    });

    const syncChips = () => {
      chipMap.forEach(({ seg, btn }) => {
        btn.classList.toggle("active", seg.classList.contains("active"));
      });
    };
    syncChips();

    const chipObserver = new MutationObserver(syncChips);
    chipObserver.observe(segmenTab, {
      attributes: true,
      attributeFilter: ["class"],
      subtree: true,
    });

    guide.appendChild(chips);
  } else {
    const otherSegmens = jumpSegmens.filter(seg => seg.dataset.jump !== "video");
    if (otherSegmens.length > 0) {
      const chips = document.createElement("div");
      chips.className = "mvg-chips";

      otherSegmens.forEach(seg => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mvg-chip";
        const label = seg.querySelector("span")?.textContent.trim() || seg.textContent.trim();
        btn.textContent = label;
        btn.addEventListener("click", () => seg.click());
        chips.appendChild(btn);
      });
      guide.appendChild(chips);
    }
  }

  if (nextBtn) {
    const cta = document.createElement("button");
    cta.type = "button";
    cta.className = "mvg-cta";
    const nextLabel = nextBtn.querySelector("span, b")?.textContent.trim()
      || nextBtn.textContent.trim()
      || "Lanjutkan";
    cta.textContent = nextLabel;
    cta.addEventListener("click", () => nextBtn.click());
    guide.appendChild(cta);
  } else {
    const firstNext = jumpSegmens.find(seg => seg.dataset.jump !== "video");
    if (firstNext) {
      const cta = document.createElement("button");
      cta.type = "button";
      cta.className = "mvg-cta";
      const nextLabel = firstNext.querySelector("span")?.textContent.trim() || "Berikutnya";
      cta.textContent = `Lanjut ke ${nextLabel} →`;
      cta.addEventListener("click", () => firstNext.click());
      guide.appendChild(cta);
    }
  }

  playerEl.insertAdjacentElement("afterend", guide);
}

initMobileVideoGuide();

function printPage() {
  document.body.classList.add("print");

  // Timeout bersarang untuk memberikan DOM reflow rendering template display: grid
  setTimeout(() => {
    window.print();
    setTimeout(() => {
      document.body.classList.remove("print");
    }, 500);
  }, 150);
}