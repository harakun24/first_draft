const datas = document.querySelector(".group-list");

// function onYouTubeIframeAPIReady() {
//   player = new YT.Player("player", {
//     videoId: "_oNJRCB5kxY",
//     width: "100%",
//     height: "100%",
//   });
// }


initYouTubePlayer("bab-4-media-1");


function jumpSegmen(e) {

  document.querySelector(".segmen.active")?.classList.remove("active");
  const view = e.currentTarget.dataset.jump;
  try {

    player.pauseVideo()
  } catch (err) {
    console.log(err);
  }
  e.currentTarget.classList.add("active");
  document.querySelector(".area.active")?.classList.remove("active");

  if (view == "video")
    console.log({ view });

  if (view === 'rencana') {
    const MIN_EXPLORE_REQUIRED = 3;
    const exploredCount = typeof exploredRegions !== 'undefined' ? exploredRegions.size : 0;

    if (exploredCount < MIN_EXPLORE_REQUIRED) {
      alert(`Misi belum selesai! Anda baru menjelajahi ${exploredCount} dari ${MIN_EXPLORE_REQUIRED} wilayah minimal. Silakan jelajahi pulau lainnya terlebih dahulu.`);

      return goto("peta-budaya");
    }
  }

  document.querySelector(".area." + view)?.classList.add("active");
  store.add("film-state", view);

}

// document.querySelector("[data-jump='vid']").click();
function goto(tag) {


  document.querySelector(`[data-jump='${tag}']`).click();
}
// here
// here
// here
// here
// here
// here
// here
// here
// here
// here
// here
goto("video");
// here
// here
// here
// here
// here
// here
// here
// here
// here
const modal = document.querySelector(".modal");

const budayaData = {
  sumatra: {
    region: "SUMATRA · ACEH",
    title: "Meugang",
    fakta: "Tradisi memasak daging dan menikmatinya bersama keluarga, kerabat, dan yatim piatu menjelang Ramadan, Idulfitri, dan Iduladha di Aceh.",
    pemantikBold: "Nilai kebersamaan dan sedekah dalam tradisi Meugang bisa dikemas menjadi feature human interest.",
    pemantikDesc: "Siapa tokoh yang bisa diwawancarai untuk menonjolkan empati sosial ini?"
  },
  jawa: {
    region: "JAWA · SURAKARTA",
    title: "Grebeg Sudiro",
    fakta: "Perpaduan harmonis antara tradisi Imlek dan budaya Jawa di Kota Surakarta yang menjadi simbol nyata spirit keharmonisan dalam kebinekaan.",
    pemantikBold: "Fakta unik ini dapat menjadi modal untuk menentukan sudut cerita feature.",
    pemantikDesc: "Bagian mana yang paling menarik untuk digali?"
  },
  kalimantan: {
    region: "KALIMANTAN · DAYAK",
    title: "Tari Hornbill",
    fakta: "Tarian sakral yang melambangkan burung Enggang, simbol dunia atas dan kepemimpinan dalam mitologi suku Dayak.",
    pemantikBold: "Visualisasi kostum dan makna filosofis gerakannya sangat kaya.",
    pemantikDesc: "Bagaimana cara mendeskripsikan aura magis tarian ini ke dalam teks?"
  },
  sulawesi: {
    region: "SULAWESI · TORAJA",
    title: "Rambu Solo'",
    fakta: "Upacara pemakaman adat Toraja yang megah untuk mengantarkan roh leluhur kembali ke keabadian (Puya).",
    pemantikBold: "Skala upacara dan nilai pengorbanan material memiliki dimensi sosiologis yang kuat.",
    pemantikDesc: "Fokus pada persiapan bertahun-tahun atau nilai gotong royongnya?"
  },
  bali: {
    region: "BALI & NUSA TENGGARA",
    title: "Perang Topat",
    fakta: "Tradisi saling lempar ketupat antara umat Islam dan Hindu di Lombok sebagai wujud rasa syukur atas hasil panen.",
    pemantikBold: "Toleransi antar-agama yang dirayakan lewat 'perang' adalah oksimoron yang menarik.",
    pemantikDesc: "Lead (pembuka) feature seperti apa yang bisa memancing rasa penasaran pembaca?"
  },
  papua: {
    region: "MALUKU & PAPUA",
    title: "Bakar Batu",
    fakta: "Tradisi memasak bersama menggunakan batu panas sebagai bentuk rasa syukur, perdamaian, atau menyambut tamu penting.",
    pemantikBold: "Prosesi kolektif pembagian tugas mencerminkan kesetaraan gender prasejarah.",
    pemantikDesc: "Apakah peran laki-laki penyiap batu dan perempuan penata daun bisa jadi fokus cerita?"
  }
};

// State Manager
let exploredRegions = new Set();
let currentRegion = null;
const MIN_EXPLORE_REQUIRED = 3;

// Fungsi Membuka Modal
function openBudaya(regionId) {
  const data = budayaData[regionId];
  if (!data) return;

  currentRegion = regionId;

  // Isi data ke dalam modal
  document.getElementById('modal-region').innerText = data.region;
  document.getElementById('modal-title').innerText = data.title;
  document.getElementById('modal-fakta').innerText = data.fakta;
  document.getElementById('modal-pemantik-bold').innerText = data.pemantikBold;
  document.getElementById('modal-pemantik-desc').innerText = data.pemantikDesc;

  // Tampilkan Modal
  document.getElementById('modal-budaya').showPopover();
}

// Fungsi Menutup Modal
function closeBudaya() {
  document.getElementById('modal-budaya').hidePopover();
  currentRegion = null;
}

// Fungsi Saat User Menekan "Tandai Sudah Dipelajari"
function markAsLearned() {
  if (currentRegion) {
    exploredRegions.add(currentRegion);
    pinMarkers.get(currentRegion)?.setStyle({ fillColor: "#22c55e" });
    updateProgressUI();
  }
  closeBudaya();
}

// Fungsi Mengupdate Tampilan Bar Progres di Sidebar
function updateProgressUI() {
  const count = exploredRegions.size;
  const progressText = document.getElementById('progress-count');
  const btnLanjut = document.getElementById('btn-lanjut-peta');

  // Update Teks (Capping display limit at 3 for the requirement UI, or show total)
  const displayCount = count > MIN_EXPLORE_REQUIRED ? MIN_EXPLORE_REQUIRED : count;
  progressText.innerText = `${displayCount}/${MIN_EXPLORE_REQUIRED}`;

  // Update Visual Bars
  for (let i = 1; i <= MIN_EXPLORE_REQUIRED; i++) {
    const bar = document.getElementById(`bar-${i}`);
    if (i <= count) {
      bar.classList.add('done');
    }
  }

  // Buka Kunci Tombol Lanjut jika terpenuhi
  if (count >= MIN_EXPLORE_REQUIRED) {
    btnLanjut.disabled = false;
    btnLanjut.classList.remove('disabled');
  }
}

const INDONESIA_GEOJSON =
  "https://ahsa29.github.io/kpu-osm-boundaries-2026/data/2026-10-10b/MapNational.geojson";

// const mapElement = document.getElementById("indo-map");
// const statusElement = document.getElementById("indo-map-status");

// const map = L.map(mapElement, {
//   renderer: L.svg({
//     // padding: 0.5
//   }),

//   zoomControl: false,
//   scrollWheelZoom: true,

//   touchZoom: true,
//   doubleClickZoom: true,
//   dragging: true,

//   minZoom: 1,
//   maxZoom: 10,
//   zoomSnap: 0.25
//   // }).setView([-2.5, 118], 4);
// }).setView([0, 0], 10);


const mapElement = document.getElementById("indo-map");
const statusElement = document.getElementById("indo-map-status");

const map = L.map(mapElement, {
  renderer: L.svg(),

  zoomControl: false,
  scrollWheelZoom: true,
  touchZoom: true,
  doubleClickZoom: true,
  dragging: true,

  minZoom: 3,
  maxZoom: 10,
  zoomSnap: 0.25
}).setView([-2.5, 118], 4);

// L.control.zoom({
//   position: "bottomright"
// }).addTo(map);

// Kontrol zoom.
L.control.zoom({
  position: "bottomright"
}).addTo(map);

// Data batas wilayah dan atribusi.
const attribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Geofabrik Indonesia · ODbL 1.0';

// Koordinat contoh lokasi budaya.
// Silakan sesuaikan dengan titik lokasi acara sebenarnya.
const pinMarkers = new Map();

const culturalPins = [
  {
    key: "sumatra",
    title: "Meugang",
    region: "Aceh",
    lat: 5.5483,
    lng: 95.3238,
    color: "#ef4444"
  },
  {
    key: "jawa",
    title: "Grebeg Sudiro",
    region: "Surakarta",
    lat: -7.5696,
    lng: 110.8318,
    color: "#ef4444"
  },
  {
    key: "kalimantan",
    title: "Tari Hornbill",
    region: "Kalimantan Timur",
    lat: -0.5022,
    lng: 117.1536,
    color: "#ef4444"
  },
  {
    key: "sulawesi",
    title: "Rambu Solo'",
    region: "Tana Toraja",
    lat: -3.0753,
    lng: 119.7426,
    color: "#ef4444"
  },
  {
    key: "bali",
    title: "Perang Topat",
    region: "Lingsar, Lombok",
    lat: -8.5767,
    lng: 116.1426,
    color: "#ef4444"
  },
  {
    key: "papua",
    title: "Bakar Batu",
    region: "Wamena",
    lat: -4.0953,
    lng: 138.9533,
    color: "#ef4444"
  }
];

// Membuat isi popup tanpa menyisipkan HTML dari data.
function createPopup(pin) {
  const container = document.createElement("div");

  const title = document.createElement("strong");
  title.textContent = pin.title;

  const region = document.createElement("div");
  region.textContent = pin.region;

  container.append(title, region);

  return container;
}

// Membuat semua pin budaya.
function renderCulturalPins() {
  const layer = L.layerGroup().addTo(map);

  for (const pin of culturalPins) {
    const marker = L.circleMarker(
      [pin.lat, pin.lng],
      {
        radius: 7,
        color: "#ffffff",
        weight: 3,
        fillColor: exploredRegions.has(pin.key) ? "#22c55e" : pin.color,
        fillOpacity: 1,
        opacity: 1
      }
    ).addTo(layer);

    pinMarkers.set(pin.key, marker);

    // Label saat hover di desktop.
    marker.bindTooltip(pin.title, {
      direction: "top",
      offset: [0, -9],
      opacity: 0.95
    });

    // Label saat diklik atau disentuh.
    marker.bindPopup(createPopup(pin), {
      closeButton: true,
      autoPan: true,
      maxWidth: 220
    });

    marker.on("click", () => {
      if (typeof window.openBudaya === "function") {
        window.openBudaya(pin.key);
      }
    });
  }

  return layer;
}


// Simpan bounds setelah GeoJSON berhasil dimuat.
let indonesiaBounds = null;
let initialFitDone = false;

// Fit hanya setelah ukuran container benar-benar tersedia.
function fitIndonesiaMap() {
  if (initialFitDone || !indonesiaBounds) return;

  const width = mapElement.clientWidth;
  const height = mapElement.clientHeight;

  // Jangan menghitung zoom saat container belum terlihat.
  if (width < 100 || height < 100) return;

  // Perbarui ukuran internal Leaflet.
  map.invalidateSize({
    pan: false,
    animate: false
  });

  initialFitDone = true;

  const mobile = width <= 640;
  const padding = mobile ? 14 : 28;

  // Hitung posisi tengah dan zoom secara otomatis.
  map.fitBounds(indonesiaBounds, {
    paddingTopLeft: L.point(padding, padding),
    paddingBottomRight: L.point(padding, padding),

    // Batas maksimum zoom, bukan zoom wajib.
    maxZoom: mobile ? 4.5 : 5,

    animate: false
  });
}

// Pantau ukuran container, termasuk ketika sebelumnya tersembunyi.
const mapObserver = new ResizeObserver(() => {
  map.invalidateSize({
    pan: false
  });

  fitIndonesiaMap();
});

mapObserver.observe(mapElement);

async function initializeIndonesiaMap() {
  try {
    const response = await fetch(INDONESIA_GEOJSON);

    if (!response.ok) {
      throw new Error(`GeoJSON HTTP ${response.status}`);
    }

    const geojson = await response.json();

    const indonesiaLayer = L.geoJSON(geojson, {
      interactive: false,

      style: {
        color: "#94a3b8",
        weight: 0.7,
        opacity: 1,
        fillColor: "#cbd5e1",
        fillOpacity: 1,
        lineJoin: "round"
      }
    }).addTo(map);

    indonesiaBounds = indonesiaLayer.getBounds();

    if (!indonesiaBounds.isValid()) {
      throw new Error("Invalid Indonesia GeoJSON bounds");
    }

    // Debug koordinat geografis.
    console.log(
      "Indonesia bounds [west, south, east, north]:",
      indonesiaBounds.toBBoxString()
    );

    renderCulturalPins();

    statusElement.hidden = true;

    // Coba fit. Jika container belum terlihat,
    // ResizeObserver akan menjalankannya saat tersedia.
    fitIndonesiaMap();

  } catch (error) {
    console.error("Indonesia map error:", error);

    statusElement.textContent =
      "Peta gagal dimuat. Periksa GeoJSON dan koneksi.";
  }
}

initializeIndonesiaMap();
