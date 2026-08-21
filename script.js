document.addEventListener('DOMContentLoaded', () => {

  // Interaksi Tombol Hobi Musik
  const musicBtn = document.getElementById('musicBtn');
  const musicStatus = document.getElementById('musicStatus');
  let isPlaying = false;

  musicBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;

    if (isPlaying) {
      musicBtn.textContent = 'Hentikan Musik';
      musicStatus.textContent = '🎵 Sedang memutar irama fokus TJKT...';
    } else {
      musicBtn.textContent = 'Putar Ilustrasi Musik';
      musicStatus.textContent = '⏹️ Musik dihentikan.';
    }
  });

  // Handler Form Kontak
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim.');
    contactForm.reset();
  });

});
