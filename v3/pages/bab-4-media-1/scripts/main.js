const datas = document.querySelector(".group-list");

// function onYouTubeIframeAPIReady() {
//   player = new YT.Player("player", {
//     videoId: "_oNJRCB5kxY",
//     width: "100%",
//     height: "100%",
//   });
// }


function initYouTubePlayer() {
  if (player) return;
  player = new YT.Player("player", {
    videoId: "_oNJRCB5kxY",
    width: "100%",
    height: "100%",
  });
}

function onYouTubeIframeAPIReady() {
  initYouTubePlayer();
}

if (window.YT && typeof window.YT.ready === "function") {
  YT.ready(initYouTubePlayer);
}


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