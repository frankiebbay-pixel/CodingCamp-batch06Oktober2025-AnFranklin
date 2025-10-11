window.onload = function() {
  // Minta nama dari pengunjung
  let name = "";

  while (!name) {
    name = prompt("Masukkan nama Anda:");
    if (name === null) { // Jika klik Cancel
      name = "Tamu";
      break;
    }
  }

  // Tampilkan sapaan di halaman Home
  const welcomeText = document.getElementById("welcomeText");
  welcomeText.textContent = `Hi ${name}, Selamat datang di Website bidang Ketenagaan!`;

  // Opsional: simpan nama di localStorage biar tidak muncul lagi tiap refresh
  localStorage.setItem("visitorName", name);

// ====== Bagian Form Contact ======
  const form = document.getElementById("contactForm");
  const box = document.getElementById("messageBox");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // hentikan reload halaman

    const inputName = document.getElementById("name").value.trim();
    const inputEmail = document.getElementById("email").value.trim();
    const inputMessage = document.getElementById("message").value.trim();

    if (!inputName || !inputEmail || !inputMessage) {
      alert("Harap isi semua kolom terlebih dahulu!");
      return;
    }

    // Tampilkan alert
    alert("Pesan Anda telah terkirim!");

    // Tampilkan data ke kotak hasil
    document.getElementById("outName").textContent = inputName;
    document.getElementById("outEmail").textContent = inputEmail;
    document.getElementById("outMessage").textContent = inputMessage;

    // Tanggal otomatis
    const now = new Date();
    const tanggal = now.toLocaleString("id-ID", {
      dateStyle: "full",
      timeStyle: "short"
    });
    document.getElementById("outDate").textContent = tanggal;

    // Tampilkan kotak hasil
    box.classList.remove("hidden");

    // Reset form
    form.reset();
  });
};