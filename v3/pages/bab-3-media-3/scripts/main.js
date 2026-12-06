let progres = new Set();
const datas = document.querySelector(".group-list");

function jumpSegmen(e) {

  document.querySelector(".segmen.active")?.classList.remove("active");
  const view = e.currentTarget.dataset.jump;
  try {

    player.pauseVideo()
  } catch {

  }
  e.currentTarget.classList.add("active");
  document.querySelector(".area.active")?.classList.remove("active");

  if (view == "video" && !store.get("bab3-pilihan"))
    return goto("pilih")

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
goto("pilih");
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

// modal.showPopover();
// store.clean();

async function savePdf() {

  const { jsPDF } = window.jspdf;
  const el = document.querySelector(".table");
  try {

    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true
    });
    const imgData = canvas.toDataURL('image/png');

    let pdfWidth = 210;
    let pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: [pdfWidth, pdfHeight] });


    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    const kelompok = store.get("bab3-persiapan").nama;
    const kelas = store.get("bab3-persiapan").kelas;
    pdf.save(`laporan kelompok ${kelompok} kelas ${kelas}.pdf`);

  } catch (error) {
    console.error('Terjadi kesalahan saat mengunduh:', error);
  }
}

store.clean()

if (!store.get("bab3-naskah"))
  store.set("bab3-naskah", 1);

const arrNaskah = [
  "Meunasah", "Mati Sunyi"
];

const naskahData = {
  1: {
    judul: "Meunasah",
    html: `
      <p>
        <b>
          Sebuah meunasah tua dengan dindingnya yang menguning serta
          dedaunan kering di atap.
        </b>
        <span class="pointer opener latar" onclick="openModal('latar')">
          Buka
        </span>
      </p>

      <p><b>Adegan 1</b></p>

      <div class="dialog">
        <p>
          <b>POLEM IBRAHIM</b>
          <span class="pointer opener tokoh" onclick="openModal('tokoh')">
            Buka
          </span>
        </p>

        <p>
          Meunasahku, warisan leluhurku.
          <span>(Tersenyum)</span>. Tak akan kubiarkan engkau hilang
          ditelan zaman.
          <span class="pointer opener kramagung" onclick="openModal('kramagung')">
            Buka
          </span>
        </p>
      </div>

      <p>
        <b>
          Suara mobil mewah terdengar berhenti. Tiga lelaki
          berpakaian rapi muncul. Ketiganya menatap meunasah.
        </b>
      </p>

      <div class="dialog">
        <p><b>LELAKI BERDASI 1</b></p>

        <p>
          Ini bangunan tua yang tahan digempur Belanda itu ya?
          <span class="pointer opener dialog" onclick="openModal('dialog')">
            Buka
          </span>
        </p>
      </div>
    `,
    kutipan: {
      latar: "Sebuah meunasah tua dengan dindingnya yang menguning serta dedaunan kering di atap.",
      kramagung: "(Tersenyum)",
      tokoh: "POLEM IBRAHIM",
      dialog: "Ini bangunan tua yang tahan digempur Belanda itu ya?"
    }
  },
  2: {
    judul: "Mati Sunyi",
    html: `
      <p>
        <b>
          Ruang keluarga yang ramai dengan suara televisi dan dering telepon.
          Di atas meja tergeletak beberapa koran lokal dengan berita kematian
          sang Bibi.
        </b>
        <span class="pointer opener latar" onclick="openModal('latar')">
          Buka
        </span>
      </p>

      <p><b>Adegan 1</b></p>

      <div class="dialog">
        <p>
          <b>KEPONAKAN</b>
          <span class="pointer opener tokoh" onclick="openModal('tokoh')">
            Buka
          </span>
        </p>

        <p>
          Koran-koran menulis tentang kematian Bibiku.
          <span>(Menatap halaman koran dengan haru)</span>. Seorang pejuang
          kemanusiaan telah pergi! Bahkan pemerintah mengumumkan pengibaran
          bendera setengah tiang.
          <span class="pointer opener kramagung" onclick="openModal('kramagung')">
            Buka
          </span>
        </p>
      </div>

      <p>
        <b>
          Suara dering telepon dan langkah wartawan terdengar mendekat.
          Seorang wartawan lokal muncul membawa catatan.
        </b>
      </p>

      <div class="dialog">
        <p><b>WARTAWAN</b></p>

        <p>
          Andai saja politik sempit tidak ikut bermain, seharusnya beliaulah
          yang pantas mendapatkan Nobel Perdamaian! Bagaimana rencana upacara
          ngaben untuk beliau?
          <span class="pointer opener dialog" onclick="openModal('dialog')">
            Buka
          </span>
        </p>
      </div>
    `,
    kutipan: {
      latar: "Ruang keluarga yang ramai dengan suara televisi dan dering telepon. Di atas meja tergeletak beberapa koran lokal dengan berita kematian sang Bibi.",
      kramagung: "(Menatap halaman koran dengan haru)",
      tokoh: "KEPONAKAN",
      dialog: "Andai saja politik sempit tidak ikut bermain, seharusnya beliaulah yang pantas mendapatkan Nobel Perdamaian! Bagaimana rencana upacara ngaben untuk beliau?"
    }
  }
};

function renderNaskah(val) {
  const data = naskahData[val] || naskahData[1];
  const txtGroup = document.querySelector(".potongan .txt-group");
  if (txtGroup) {
    txtGroup.innerHTML = data.html;
  }

  Object.entries(data.kutipan).forEach(([key, text]) => {
    const quoteEl = document.querySelector(`.modal.${key} .group-text:last-of-type .field p`);
    if (quoteEl) quoteEl.textContent = text;
  });

  progres.clear();
  const bar = document.querySelector(".progres .child");
  const num = document.querySelector(".progres .num");
  if (bar) bar.style.width = "0%";
  if (num) num.textContent = "0";
}

function setNaskah(val) {
  store.set("bab3-naskah", val);
  renderNaskah(val);
  console.log(arrNaskah[store.get("bab3-naskah") - 1]);
  goto("eksplor");
}

renderNaskah(store.get("bab3-naskah"));

function openModal(val) {
  document.querySelector(`.modal.${val}`).showPopover();
  progres.add(val)
  document.querySelector(".progres .child").style.width = `${progres.size * 25}%`;
  document.querySelector(".num").textContent = progres.size
}