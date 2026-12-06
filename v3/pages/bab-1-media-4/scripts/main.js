
initYouTubePlayer("bab-1-media-4");

// --- INISIALISASI POOL DRAG & DROP ---
const datas = document.querySelector(".group-list");
if (datas) {
  const randoM = Array.from(datas.querySelectorAll(".item"));
  for (let i = randoM.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [randoM[i], randoM[j]] = [randoM[j], randoM[i]];
  }
  randoM.forEach(e => {
    datas.appendChild(e);
  });
}

// --- NAVIGASI TAB VIEW ---
function jumpSegmen(e) {
  document.querySelector(".segmen.active")?.classList.remove("active");
  const view = e.currentTarget.dataset.jump;
  if (player && typeof player.pauseVideo === 'function') player.pauseVideo();

  e.currentTarget.classList.add("active");
  document.querySelector(".area.active")?.classList.remove("active");
  document.querySelector(".area." + view).classList.add("active");

  if (typeof store !== 'undefined') store.add("cv-state", view);

  const segmenTab = e.currentTarget.closest(".segmen-tab");
  if (
    segmenTab &&
    window.matchMedia("(max-width: 900px)").matches &&
    !segmenTab.classList.contains("is-minimized")
  ) {
    segmenTab.querySelector(".segmen-toggle")?.click();
  }
}

// Otomatis klik tab video di awal
document.querySelector("[data-jump='video']")?.click();

// --- LOGIKA DRAG & DROP SURAT ---
let draggedItem = null;
let selectedTouchItem = null; // Membantu navigasi klik di HP

// --- INICIALISASI RANDOM & EVENT LISTENER PENDUKUNG MOBILE ---
document.addEventListener("DOMContentLoaded", () => {
  const datas = document.querySelector(".group-list");
  if (datas) {
    const randoM = Array.from(datas.querySelectorAll(".item"));
    for (let i = randoM.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [randoM[i], randoM[j]] = [randoM[j], randoM[i]];
    }
    randoM.forEach(e => datas.appendChild(e));
  }

  // Tambahkan event klik & touch drag-drop untuk mendukung pengguna Mobile
  document.querySelectorAll(".item").forEach(item => {
    item.addEventListener("click", handleItemTouchSelect);
    initTouchDrag(item);
  });

  document.querySelectorAll(".slot").forEach(slot => {
    slot.addEventListener("click", handleSlotTouchDrop);
  });
});

// --- TOUCH DRAG & DROP UNTUK MOBILE ---
function initTouchDrag(item) {
  let startX = 0;
  let startY = 0;
  let offsetX = 0;
  let offsetY = 0;
  let isDragging = false;
  let gestureDecided = false;
  let holdTimer = null;
  let ghostEl = null;
  let activeDropTarget = null;

  const clearDropHighlight = () => {
    if (activeDropTarget) {
      activeDropTarget.classList.remove("drag-over");
      activeDropTarget = null;
    }
  };

  const startDrag = (clientX, clientY) => {
    if (isDragging) return;
    isDragging = true;
    gestureDecided = true;

    const rect = item.getBoundingClientRect();
    offsetX = clientX - rect.left;
    offsetY = clientY - rect.top;

    ghostEl = item.cloneNode(true);
    ghostEl.classList.remove("selected-for-touch");
    Object.assign(ghostEl.style, {
      position: "fixed",
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      margin: "0",
      zIndex: "9999",
      pointerEvents: "none",
      opacity: "0.92",
      boxShadow: "0 14px 28px rgba(15, 23, 42, 0.22)",
      transform: "scale(1.04)",
      backgroundColor: "#ffffff",
      border: "1.5px solid #2563eb",
      borderRadius: "8px",
      padding: "10px 14px",
      fontSize: "0.85rem",
      fontWeight: "600",
      color: "#1e3a8a",
    });
    document.body.appendChild(ghostEl);

    item.classList.add("is-touch-dragging");
    document.querySelectorAll(".item").forEach(el => el.classList.remove("selected-for-touch"));
    selectedTouchItem = null;
  };

  const moveGhost = (clientX, clientY) => {
    if (!ghostEl) return;
    ghostEl.style.left = `${clientX - offsetX}px`;
    ghostEl.style.top = `${clientY - offsetY}px`;

    const elUnder = document.elementFromPoint(clientX, clientY);
    const dropTarget = elUnder?.closest(".slots .slot[data-target], [data-pool]");

    if (dropTarget !== activeDropTarget) {
      clearDropHighlight();
      if (dropTarget) {
        dropTarget.classList.add("drag-over");
        activeDropTarget = dropTarget;
      }
    }
  };

  const cleanupTouchDrag = () => {
    clearTimeout(holdTimer);
    holdTimer = null;
    clearDropHighlight();
    item.classList.remove("is-touch-dragging");
    if (ghostEl) {
      ghostEl.remove();
      ghostEl = null;
    }
  };

  item.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    isDragging = false;
    gestureDecided = false;

    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      if (!gestureDecided) {
        startDrag(touch.clientX, touch.clientY);
      }
    }, 150);
  }, { passive: true });

  item.addEventListener("touchmove", (e) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;

    if (!isDragging && !gestureDecided) {
      if (Math.hypot(dx, dy) < 8) return;

      const inHorizontalPool = Boolean(item.closest("[data-pool]"));
      if (inHorizontalPool && Math.abs(dx) >= Math.abs(dy)) {
        // Biarkan scroll horizontal pool berjalan normal
        gestureDecided = true;
        clearTimeout(holdTimer);
        return;
      }

      clearTimeout(holdTimer);
      startDrag(touch.clientX, touch.clientY);
    }

    if (isDragging) {
      e.preventDefault();
      moveGhost(touch.clientX, touch.clientY);
    }
  }, { passive: false });

  item.addEventListener("touchend", (e) => {
    if (!isDragging) {
      cleanupTouchDrag();
      return;
    }

    e.preventDefault();
    const touch = e.changedTouches[0];
    const elUnder = document.elementFromPoint(touch.clientX, touch.clientY);
    const targetSlot = elUnder?.closest(".slots .slot[data-target]");
    const targetPool = elUnder?.closest("[data-pool], .pool");
    const pool = document.querySelector("[data-pool]");

    cleanupTouchDrag();

    if (targetSlot && pool) {
      if (targetSlot.children.length > 0 && targetSlot.children[0] !== item) {
        pool.appendChild(targetSlot.children[0]);
      }
      targetSlot.appendChild(item);
      cleanupInteraction();
    } else if (targetPool && pool) {
      pool.appendChild(item);
      cleanupInteraction();
    }

    isDragging = false;
  }, { passive: false });

  item.addEventListener("touchcancel", () => {
    cleanupTouchDrag();
    isDragging = false;
  });
}

// --- 1. DESKTOP DRAG AND DROP API ---
function drag(e) {
  draggedItem = e.target;
  selectedTouchItem = null; // Reset pilihan sentuh
  document.querySelectorAll(".item").forEach(el => el.classList.remove("selected-for-touch"));
}

function dropToSlot(e) {
  e.preventDefault();
  const slot = e.currentTarget;
  const pool = document.querySelector('[data-pool]');

  // Eksekusi dari Desktop Drag atau Mobile Tap
  const targetItem = draggedItem || selectedTouchItem;
  if (!targetItem) return;

  if (slot.children.length > 0) {
    pool.appendChild(slot.children[0]); // Kembalikan isi slot lama ke pool
  }

  slot.appendChild(targetItem);
  cleanupInteraction();
}

function dropToPool(e) {
  e.preventDefault();
  const pool = document.querySelector("[data-pool]");
  const targetItem = draggedItem || selectedTouchItem;

  if (targetItem && pool) {
    pool.appendChild(targetItem);
    cleanupInteraction();
  }
}

// --- 2. MOBILE TAP-TO-PLACE SYSTEM (PENGGANTI DRAG DI HP) ---
function handleItemTouchSelect(e) {
  const item = e.currentTarget;

  // Jika item sudah berada di dalam slot, klik akan mengembalikannya ke pool
  if (item.closest('.slot')) {
    const pool = document.querySelector('[data-pool]');
    if (pool) {
      pool.appendChild(item);
      cleanupInteraction();
      return;
    }
  }

  // Jika item di pool, tandai sebagai aktif untuk dipindah ke slot
  document.querySelectorAll(".item").forEach(el => el.classList.remove("selected-for-touch"));
  selectedTouchItem = item;
  item.classList.add("selected-for-touch");
  draggedItem = null;
}

function handleSlotTouchDrop(e) {
  const slot = e.currentTarget;
  const pool = document.querySelector('[data-pool]');

  if (selectedTouchItem && pool) {
    if (slot.children.length > 0) {
      pool.appendChild(slot.children[0]); // Kembalikan isi lama
    }
    slot.appendChild(selectedTouchItem);
    cleanupInteraction();
  }
}

function cleanupInteraction() {
  document.querySelectorAll(".item").forEach(el => el.classList.remove("selected-for-touch"));
  draggedItem = null;
  selectedTouchItem = null;
  updateCounter();
  resetValue();
}

// --- 3. PENGELOLAAN COUNTER & VALIDASI ---
function updateCounter() {
  const remaining = document.querySelectorAll(".group-list .item").length;
  const placedCount = 9 - remaining;
  const counterEl = document.getElementById("counter");
  if (counterEl) counterEl.innerText = `${placedCount}/9`;
}

function resetValue() {
  document.querySelectorAll(".slots .slot[data-target]").forEach(e => {
    e.classList.remove('correct', 'wrong');
  });
  document.querySelectorAll(".label").forEach(e => {
    e.classList.remove("wrong", "correct");
    const dfas = e.querySelector(".dfas");
    if (dfas) dfas.innerHTML = "";
  });
}

const correctSound = new Audio("../../public/sounds/correct.mp3");

function validate() {
  let correctCount = 0;
  let wrongCount = 0;
  let emptyCount = 0;
  const results = [];

  document.querySelectorAll('.slots .slot[data-target]').forEach(slot => {
    const slotNumber = slot.dataset.target;
    const item = slot.children[0];
    slot.classList.remove("correct", "wrong");

    if (item) {
      const isCorrect = item.dataset.item == slotNumber;
      slot.classList.add(isCorrect ? "correct" : "wrong");
      if (isCorrect) correctCount++;
      else wrongCount++;

      results.push({
        slotNumber,
        label: item.textContent.trim(),
        status: isCorrect ? "correct" : "wrong",
        statusText: isCorrect ? "Benar" : "Salah",
      });
    } else {
      emptyCount++;
      results.push({
        slotNumber,
        label: "Belum diisi",
        status: "empty",
        statusText: "Kosong",
      });
    }
  });

  counting();

  correctSound.currentTime = 0;
  correctSound.play().catch(() => {});

  const total = results.length;
  const titleEl = document.getElementById("result-modal-title");
  const descEl = document.getElementById("result-modal-desc");
  const summaryEl = document.getElementById("result-summary");
  const listEl = document.getElementById("result-list");
  const modalEl = document.getElementById("result-modal");

  if (titleEl) {
    titleEl.textContent = correctCount === total
      ? "Hebat! Semua Jawaban Benar"
      : "Hasil Pemeriksaan Jawaban";
  }
  if (descEl) {
    descEl.textContent = correctCount === total
      ? "Seluruh urutan bagian surat lamaran kerja sudah tepat."
      : "Periksa kembali bagian surat yang masih salah atau belum diisi.";
  }

  if (summaryEl) {
    summaryEl.innerHTML = "";
    const pills = [
      { cls: "correct", text: `Benar: ${correctCount}` },
      { cls: "wrong", text: `Salah: ${wrongCount}` },
    ];
    if (emptyCount > 0) {
      pills.push({ cls: "empty", text: `Kosong: ${emptyCount}` });
    }
    pills.forEach(({ cls, text }) => {
      const pill = document.createElement("span");
      pill.className = `summary-pill ${cls}`;
      pill.textContent = text;
      summaryEl.appendChild(pill);
    });
  }

  if (listEl) {
    listEl.innerHTML = "";
    results.forEach(({ slotNumber, label, status, statusText }) => {
      const row = document.createElement("div");
      row.className = `result-row ${status}`;

      const textBox = document.createElement("div");
      textBox.className = "result-row-text";
      const strong = document.createElement("strong");
      strong.textContent = `Urutan ${slotNumber}`;
      const span = document.createElement("span");
      span.textContent = label;
      textBox.append(strong, span);

      const badge = document.createElement("span");
      badge.className = `result-badge ${status}`;
      badge.textContent = statusText;

      row.append(textBox, badge);
      listEl.appendChild(row);
    });
  }

  if (modalEl && typeof modalEl.showPopover === "function") {
    modalEl.showPopover();
  }
}

function counting() {
  const correctCount = document.querySelectorAll(".slot.correct:has(.item)").length;
  const counterEl = document.getElementById("counter");
  const conEl = document.getElementById("con");

  if (counterEl) {
    const remaining = document.querySelectorAll(".group-list .item").length;
    counterEl.innerText = `${9 - remaining}/9`;
  }
  if (conEl) conEl.innerText = `${correctCount}`;

  const answ = document.querySelectorAll(".slot");
  answ.forEach(e => {
    const targetLabel = document.querySelector(`.label:nth-child(${e.dataset.target})`);
    if (!targetLabel) return;

    targetLabel.classList.remove("correct", "wrong");
    const dfas = targetLabel.querySelector(".dfas");
    if (dfas) dfas.innerHTML = "";

    if (e.classList.contains("correct")) {
      targetLabel.classList.add("correct");
      const icon = document.createElement("i");
      icon.classList.add("fas", "fa-check");
      if (dfas) dfas.appendChild(icon);
    } else if (e.classList.contains("wrong")) {
      targetLabel.classList.add("wrong");
      const icon = document.createElement("i");
      icon.classList.add("fas", "fa-close");
      if (dfas) dfas.appendChild(icon);
    }
  });
}

// --- LOGIKA FORM CV & EDIT BARIS ---

// Variabel global untuk melacak mode edit
let editTargetPengalaman = null;
let editTargetPendidikan = null;

function openModal() {
  // Reset form sebelum dibuka untuk memastikan tidak nyangkut data lama
  document.querySelector("#pengalaman").value = "";
  document.querySelector("#start").value = "";
  document.querySelector("#end").value = "";
  editTargetPengalaman = null; // Setel ke mode penambahan baru
  document.querySelector(".modal").showPopover();
}

function openModal2() {
  document.querySelector("#keahlian").value = "";
  document.querySelector(".modal2").showPopover();
}

function openModal3() {
  document.querySelector("#pendidikan").value = "";
  document.querySelector("#end2").value = "";
  editTargetPendidikan = null; // Setel ke mode penambahan baru
  document.querySelector(".modal3").showPopover();
}

function openModal4() {
  document.querySelector("#sosmed").value = "";
  document.querySelector(".modal4").showPopover();
}

function delRow(e) {
  e.currentTarget.closest('.timeline-item').remove();
}

function delLabel(e) {
  e.currentTarget.closest('.list').remove();
}

// --- FUNGSI SAVE & EDIT PENGALAMAN ---
function savePengalaman() {
  const inputPengalaman = document.querySelector("#pengalaman").value.trim();
  const rawStart = document.querySelector("#start").value;
  const rawEnd = document.querySelector("#end").value;

  if (!inputPengalaman) return alert("Pengalaman tidak boleh kosong");

  const startText = rawStart ? new Date(rawStart).toLocaleDateString("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }) : "Belum ada tanggal";
  const endText = rawEnd ? new Date(rawEnd).toLocaleDateString("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }) : "Sekarang";

  const contentHTML = `
    <div class="info">
      <h4>${inputPengalaman}</h4>
      <span>${startText} - ${endText}</span>
    </div>
    <div style="display: flex; gap: 8px;">
      <button onclick="editPengalaman(event)" class="del-btn pointer" style="color: #3b82f6;"><div data-icon="../../public/feather/edit.svg"></div></button>
      <button onclick="delRow(event)" class="del-btn pointer"><div data-icon="../../public/feather/trash-2.svg"></div></button>
    </div>
  `;

  if (editTargetPengalaman) {
    // Mode Edit: Perbarui elemen yang sudah ada
    editTargetPengalaman.dataset.title = inputPengalaman;
    editTargetPengalaman.dataset.start = rawStart;
    editTargetPengalaman.dataset.end = rawEnd;
    editTargetPengalaman.innerHTML = contentHTML;
  } else {
    // Mode Tambah: Buat elemen baru
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.dataset.title = inputPengalaman;
    el.dataset.start = rawStart;
    el.dataset.end = rawEnd;
    el.innerHTML = contentHTML;
    document.querySelector(".tabel-pengalaman").appendChild(el);
  }

  // Reload icon feather jika fungsi tersebut tersedia di global
  if (typeof feather !== 'undefined') feather.replace();

  document.querySelector(".modal").hidePopover();
}

function editPengalaman(e) {
  editTargetPengalaman = e.currentTarget.closest('.timeline-item');
  document.querySelector("#pengalaman").value = editTargetPengalaman.dataset.title;
  document.querySelector("#start").value = editTargetPengalaman.dataset.start;
  document.querySelector("#end").value = editTargetPengalaman.dataset.end;
  document.querySelector(".modal").showPopover();
}

// --- FUNGSI SAVE & EDIT PENDIDIKAN ---
function savePendidikan() {
  const inputPendidikan = document.querySelector("#pendidikan").value.trim();
  const rawEnd = document.querySelector("#end2").value;

  if (!inputPendidikan) return alert("Pendidikan tidak boleh kosong");

  const endText = rawEnd ? new Date(rawEnd).toLocaleDateString("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }) : "Sekarang";

  const contentHTML = `
    <div class="info">
      <h4>${inputPendidikan}</h4>
      <span>Tahun: ${endText}</span>
    </div>
    <div style="display: flex; gap: 8px;">
      <button onclick="editPendidikan(event)" class="del-btn pointer" style="color: #3b82f6;"><div data-icon="../../public/feather/edit.svg"></div></button>
      <button onclick="delRow(event)" class="del-btn pointer"><div data-icon="../../public/feather/trash-2.svg"></div></button>
    </div>
  `;

  if (editTargetPendidikan) {
    editTargetPendidikan.dataset.title = inputPendidikan;
    editTargetPendidikan.dataset.end = rawEnd;
    editTargetPendidikan.innerHTML = contentHTML;
  } else {
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.dataset.title = inputPendidikan;
    el.dataset.end = rawEnd;
    el.innerHTML = contentHTML;
    document.querySelector(".tabel-pendidikan").appendChild(el);
  }

  if (typeof feather !== 'undefined') feather.replace();
  document.querySelector(".modal3").hidePopover();
}

function editPendidikan(e) {
  editTargetPendidikan = e.currentTarget.closest('.timeline-item');
  document.querySelector("#pendidikan").value = editTargetPendidikan.dataset.title;
  document.querySelector("#end2").value = editTargetPendidikan.dataset.end;
  document.querySelector(".modal3").showPopover();
}

// --- FUNGSI SAVE KEAHLIAN ---
function saveKeahlian() {
  const keahlian = document.querySelector("#keahlian").value.trim();
  if (!keahlian) return;

  const strResult = `
    <div class="list">
      <span>${keahlian}</span>
      <div class="pointer" data-icon="../../public/feather/x.svg" onclick="delLabel(event)"></div>
    </div>
  `;
  document.querySelector(".keahlian-section .group-list").insertAdjacentHTML("beforeend", strResult);

  if (typeof feather !== 'undefined') feather.replace();
  document.querySelector(".modal2").hidePopover();
}

// --- FUNGSI SAVE MEDIA SOSIAL ---
function saveSosmed() {
  const sosmed = document.querySelector("#sosmed").value.trim();
  if (!sosmed) return;

  const listEl = document.createElement("div");
  listEl.className = "list";

  const spanEl = document.createElement("span");
  spanEl.textContent = sosmed;

  const delEl = document.createElement("div");
  delEl.className = "pointer";
  delEl.dataset.icon = "../../public/feather/x.svg";
  delEl.addEventListener("click", delLabel);

  listEl.append(spanEl, delEl);
  document.querySelector(".sosmed-section .group-list").appendChild(listEl);

  if (typeof feather !== 'undefined') feather.replace();
  document.querySelector(".modal4").hidePopover();
}

// --- FUNGSI EKSPOR CETAK & VALIDASI ---
async function unduh() {
  if (typeof store !== 'undefined') {
    if (!store.get("cv-state")) store.set("cv-state", "");
    if (store.get("cv-state") != "cv") return document.querySelector("[data-jump='cv']")?.click();
  }

  // 1. Tangkap semua elemen Input Form
  const inputNama = document.querySelector("#nama");
  const inputPosisi = document.querySelector("#posisi");
  const inputNomor = document.querySelector("#nomor");
  const inputEmail = document.querySelector("#email");
  const inputAlamat = document.querySelector("#alamat");
  const inputBio = document.querySelector("#bio");
  const inputFoto = document.querySelector("#foto");

  // Tangkap container data List
  const wadahPengalaman = document.querySelector(".tabel-pengalaman");
  const wadahPendidikan = document.querySelector(".tabel-pendidikan");
  const wadahKeahlian = document.querySelector(".keahlian-section .group-list");
  const wadahSosmed = document.querySelector(".sosmed-section .group-list");

  let isValid = true;

  // 2. Fungsi Eksekutor Error
  function setError(inputEl, message) {
    if (!inputEl) return;
    const group = inputEl.closest(".input-group"); // Gunakan closest untuk kepastian hirarki
    if (group) {
      group.classList.add("invalid");
      const msgEl = group.querySelector(".error-msg");
      if (msgEl) {
        msgEl.textContent = message;
      }
      isValid = false;
    }
  }

  function clearError(inputEl) {
    if (!inputEl) return;
    const group = inputEl.closest(".input-group");
    if (group) {
      group.classList.remove("invalid");
      const msgEl = group.querySelector(".error-msg");
      if (msgEl) msgEl.textContent = "";
    }
  }

  // 3. Bersihkan sisa error lama sebelum validasi baru jalan
  [inputNama, inputPosisi, inputNomor, inputEmail, inputAlamat, inputBio].forEach(clearError);

  // 4. Proses Validasi Ketat

  // Nama
  const valNama = inputNama ? inputNama.value.trim() : "";
  const nameRegex = /^[a-zA-Z\s.,'-]+$/;
  if (!valNama) {
    setError(inputNama, "Nama wajib diisi.");
  } else if (!nameRegex.test(valNama)) {
    setError(inputNama, "Nama hanya boleh berisi huruf dan tanda baca dasar.");
  } else if (valNama.length < 3) {
    setError(inputNama, "Nama terlalu pendek.");
  }

  // Posisi
  const valPosisi = inputPosisi ? inputPosisi.value.trim() : "";
  if (!valPosisi) {
    setError(inputPosisi, "Target posisi wajib diisi.");
  } else if (valPosisi.length < 3) {
    setError(inputPosisi, "Sebutkan target posisi yang lebih spesifik.");
  }

  // Nomor Telepon (Standar Indonesia)
  const valNomor = inputNomor ? inputNomor.value.replace(/[\s-]/g, '') : "";
  const phoneRegex = /^(08|62|\+62)[0-9]{7,12}$/;
  if (!valNomor) {
    setError(inputNomor, "Nomor telepon wajib diisi.");
  } else if (!phoneRegex.test(valNomor)) {
    setError(inputNomor, "Gunakan awalan 08/62/+62 dengan total 9-15 digit.");
  }

  // Email (Standar dengan TLD)
  const valEmail = inputEmail ? inputEmail.value.trim() : "";
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!valEmail) {
    setError(inputEmail, "Email wajib diisi.");
  } else if (!emailRegex.test(valEmail)) {
    setError(inputEmail, "Format email tidak valid (contoh: nama@domain.com).");
  }

  // Alamat Lengkap
  const valAlamat = inputAlamat ? inputAlamat.value.trim() : "";
  if (!valAlamat) {
    setError(inputAlamat, "Alamat domisili wajib diisi.");
  } else if (valAlamat.length < 15) {
    setError(inputAlamat, "Tuliskan alamat domisili yang lebih lengkap (min. 15 karakter).");
  }

  // Bio / Profil Singkat
  const valBio = inputBio ? inputBio.value.trim() : "";
  if (!valBio) {
    setError(inputBio, "Ringkasan profil wajib diisi.");
  } else if (valBio.length < 40) {
    setError(inputBio, "Ringkasan profil terlalu singkat (minimal 40 karakter).");
  }
  if (!inputFoto.files[0]) {
    setError(inputFoto, "Foto belum diunggah");
  }

  const file = inputFoto.files[0];

  function convertImageToBase64(file, options = {}) {
    const {
      maxSizeMB = 2,
      allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']
    } = options;

    return new Promise((resolve, reject) => {
      // 1. Cek keberadaan file
      if (!file) {
        return reject(new Error('File tidak ditemukan.'));
      }

      // 2. Validasi Tipe File
      if (!allowedTypes.includes(file.type)) {
        return reject(new Error('Format file tidak didukung. Harap unggah JPEG, PNG, atau WEBP.'));
      }

      // 3. Validasi Ukuran File

      // 4. Proses konversi ke Base64
      const reader = new FileReader();

      reader.onload = function (event) {
        // Menghasilkan string Base64 penuh (misal: "data:image/png;base64,iVBORw0KG...")
        resolve(event.target.result);
      };

      reader.onerror = function () {
        reject(new Error('Gagal membaca file gambar.'));
      };

      reader.readAsDataURL(file);
    });
  }

  const base64String = await convertImageToBase64(file);


  // Pengecekan List Data Diri (Pengalaman, Pendidikan, Keahlian)
  const isPengalamanValid = wadahPengalaman && wadahPengalaman.children.length > 0;
  const isPendidikanValid = wadahPendidikan && wadahPendidikan.children.length > 0;
  const isKeahlianValid = wadahKeahlian && wadahKeahlian.children.length > 0;

  if (!isPengalamanValid || !isPendidikanValid || !isKeahlianValid) {
    alert("CV tidak lengkap! Anda harus mengisi minimal:\n- 1 Pengalaman\n- 1 Riwayat Pendidikan\n- 1 Keahlian");
    isValid = false;
  }

  // Jika tidak lolos validasi, hentikan fungsi di sini
  if (!isValid) return;

  // 5. Transfer Data Lolos Validasi ke Render Template (.cv-doc)
  const doc = document.querySelector(".cv-doc");
  if (doc) {
    console.log({ base64String })
    document.querySelector(".img").style.backgroundImage = `url(${base64String})`
    const elNama = doc.querySelector("h2");
    if (elNama) elNama.textContent = valNama.toUpperCase();

    const elJabatan = doc.querySelector(".jabatan");
    if (elJabatan) elJabatan.textContent = valPosisi;

    const elNo = doc.querySelector(".no");
    if (elNo) elNo.textContent = valNomor;

    const elEmailDoc = doc.querySelector(".email");
    if (elEmailDoc) elEmailDoc.textContent = valEmail;

    const elAlamatDoc = doc.querySelector(".alamat");
    if (elAlamatDoc) elAlamatDoc.textContent = valAlamat;

    const elAbout = doc.querySelector(".about");
    if (elAbout) elAbout.textContent = valBio;

    // Bersihkan isi container render lama sebelum inject baru
    const renderPengalaman = document.querySelector(".p.for-pengalaman .group-list");
    const renderPendidikan = document.querySelector(".p.for-pendidikan .group-list");
    const renderKeahlian = document.querySelector(".p.for-keahlian ul");
    const sectionSosmed = document.querySelector(".p.for-sosmed");
    const renderSosmed = document.querySelector(".p.for-sosmed ul");

    if (renderPengalaman) renderPengalaman.innerHTML = "";
    if (renderPendidikan) renderPendidikan.innerHTML = "";
    if (renderKeahlian) renderKeahlian.innerHTML = "";
    if (renderSosmed) renderSosmed.innerHTML = "";

    // Looping DOM Pengalaman (Memasukkan data dari timeline ke layout cetak)
    if (wadahPengalaman && renderPengalaman) {
      wadahPengalaman.querySelectorAll(".timeline-item").forEach(el => {
        const titleEl = el.querySelector("h4");
        const dateEl = el.querySelector("span");
        if (titleEl && dateEl) {
          renderPengalaman.innerHTML += `
            <div class="desc">
              <p>${titleEl.textContent}</p>
              <b>${dateEl.textContent}</b>
            </div>
          `;
        }
      });
    }

    // Looping DOM Pendidikan
    if (wadahPendidikan && renderPendidikan) {
      wadahPendidikan.querySelectorAll(".timeline-item").forEach(el => {
        const titleEl = el.querySelector("h4");
        const dateEl = el.querySelector("span");
        if (titleEl && dateEl) {
          renderPendidikan.innerHTML += `
            <div class="desc">
              <p>${titleEl.textContent}</p>
              <b>${dateEl.textContent}</b>
            </div>
          `;
        }
      });
    }

    // Looping DOM Keahlian
    if (wadahKeahlian && renderKeahlian) {
      Array.from(wadahKeahlian.children).forEach(el => {
        const spanText = el.querySelector("span");
        if (spanText) {
          renderKeahlian.innerHTML += `<li>${spanText.textContent}</li>`;
        }
      });
    }

    // Looping DOM Media Sosial
    if (sectionSosmed && renderSosmed) {
      const sosmedItems = wadahSosmed ? Array.from(wadahSosmed.children) : [];
      if (sosmedItems.length > 0) {
        sectionSosmed.style.display = "";
        sosmedItems.forEach(el => {
          const spanText = el.querySelector("span");
          if (spanText) {
            const li = document.createElement("li");
            li.textContent = spanText.textContent;
            renderSosmed.appendChild(li);
          }
        });
      } else {
        sectionSosmed.style.display = "none";
      }
    }
  }

  // 6. Jalankan Proses Print
  document.body.classList.add("print");

  // Timeout bersarang untuk memberikan DOM reflow rendering template display: grid
  setTimeout(() => {
    window.print();
    setTimeout(() => {
      document.body.classList.remove("print");
    }, 500);
  }, 150);
}

// Hapus invalid state saat pengetikan ulang
document.querySelectorAll(".input-group input, .input-group textarea").forEach(input => {
  input.addEventListener("input", (e) => {
    e.target.parentElement.classList.remove("invalid");
  });
});

