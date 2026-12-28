/**
 * Tombol kembali ke buku digital.
 *
 * Prioritas tujuan setelah tab gagal ditutup:
 * 1. URL eksplisit dari data-book-return-url atau query ?bookReturn=...
 * 2. Halaman sebelumnya di browser history
 * 3. document.referrer sebagai fallback terakhir
 */
(() => {
  "use strict";

  const BUTTON_ID = "custom-close-tab-btn";

  if (!document.body || document.getElementById(BUTTON_ID)) return;

  function normalizeHttpUrl(value) {
    if (!value) return "";

    try {
      const url = new URL(value, window.location.href);
      return url.protocol === "http:" || url.protocol === "https:"
        ? url.href
        : "";
    } catch {
      return "";
    }
  }

  function getExplicitReturnUrl() {
    const params = new URLSearchParams(window.location.search);
    return normalizeHttpUrl(
      document.body.dataset.bookReturnUrl || params.get("bookReturn")
    );
  }

  function getReferrerUrl() {
    return normalizeHttpUrl(document.referrer);
  }

  const closeButton = document.createElement("button");
  closeButton.id = BUTTON_ID;
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Tutup halaman dan kembali ke buku");
  closeButton.title = "Kembali ke buku digital";
  closeButton.textContent = "✕ Tutup";

  closeButton.addEventListener("click", () => {
    if (closeButton.disabled) return;

    closeButton.disabled = true;

    const explicitReturnUrl = getExplicitReturnUrl();
    const referrerUrl = getReferrerUrl();

    try {
      window.close();
    } catch {
      // Browser dapat menolak penutupan tab yang tidak dibuat oleh script.
    }

    window.setTimeout(() => {
      if (window.closed) return;

      // Tujuan eksplisit paling akurat untuk halaman yang dibuka dari buku.
      if (explicitReturnUrl) {
        window.location.replace(explicitReturnUrl);
        return;
      }

      // Pertahankan perilaku seperti tombol pada buku digital referensi.
      if (window.history.length > 1) {
        window.history.back();
        return;
      }

      // Fallback untuk navigasi satu-tab yang masih mengirimkan referrer.
      if (referrerUrl) {
        window.location.replace(referrerUrl);
        return;
      }

      // Tidak ada konteks halaman asal. Aktifkan kembali tombol agar tidak macet.
      closeButton.disabled = false;
    }, 150);
  });

  document.body.appendChild(closeButton);
})();
