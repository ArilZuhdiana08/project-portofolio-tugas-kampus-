// Alert saat form dikirim
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      alert("Terima kasih, pesan Anda telah terkirim!");
      form.reset();
    });
  }
});

// Fitur tambahan: menampilkan jam otomatis di footer
const footer = document.querySelector("footer");
const waktu = new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });
if (footer) footer.innerHTML += `<p>${waktu}</p>`;
