// Tunggu hingga seluruh dokumen HTML siap
document.addEventListener('DOMContentLoaded', () => {

    // --- INI SOLUSI BARU & UTAMA ---
    // Matikan fitur "auto-scroll restoration" bawaan browser.
    // Ini memberitahu browser: "Jangan coba-coba pulihkan posisi scroll, saya akan atur sendiri."
    if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
    }
    // --- AKHIR SOLUSI BARU ---

    // --- Ambil Elemen ---
    const startScreen = document.getElementById('start-screen');
    const startButton = document.getElementById('start-button');
    const chatContainer = document.getElementById('chat-container');
    const chatBody = document.querySelector('.chat-body');
    const allBubbles = document.querySelectorAll('.chat-bubble');
    
    const music = document.getElementById('background-music');
    const musicToggle = document.getElementById('music-toggle');
    
    // --- Fungsi Animasi Bubble ---
    function showBubblesSequentially() {
        
        // (Perintah reset scroll kita pindahkan kembali ke Event Listener)

        let delay = 500; // Jeda awal sebelum bubble pertama muncul
        
        allBubbles.forEach((bubble, index) => {
            setTimeout(() => {
                // Cek apakah pengguna berada di bawah sebelum bubble baru muncul.
                // Toleransi 30px agar tidak harus pas di paling bawah.
                const isScrolledToBottom = chatBody.scrollHeight - chatBody.clientHeight <= chatBody.scrollTop + 30;

                bubble.classList.add('visible');

                // Hanya scroll ke bawah jika pengguna memang sudah di bawah.
                // Jika mereka scroll ke atas untuk membaca, biarkan posisi scroll tetap.
                if (isScrolledToBottom) {
                    chatBody.scrollTop = chatBody.scrollHeight;
                }
            }, delay);
            
            // Tentukan jeda untuk bubble berikutnya
            if (bubble.classList.contains('image-bubble')) {
                delay += 1500; // Jeda lebih lama setelah gambar
            } else if (bubble.classList.contains('system-message')) {
                delay += 700; // Jeda singkat untuk pesan sistem
            } else {
                delay += 1000; // Jeda standar untuk teks
            }
        });
    }

    // --- Event Listener Tombol Mulai ---
    startButton.addEventListener('click', () => {
        // 1. Sembunyikan layar pembuka
        startScreen.style.opacity = '0';
        setTimeout(() => {
            startScreen.style.display = 'none';
        }, 500); // Tunggu animasi fade-out selesai

        // 2. Tampilkan kontainer chat
        chatContainer.classList.add('visible');
        musicToggle.classList.add('visible');

        // --- PERBAIKAN: Set scrollTop = 0 DI SINI ---
        // Karena kita sudah mematikan fitur 'manual' di atas,
        // perintah ini sekarang akan 100% dipatuhi.
        setTimeout(() => {
            chatBody.scrollTop = 0;
        }, 10); // Delay kecil untuk memastikan render
        // --- AKHIR PERBAIKAN ---

        // 3. Putar musik
        music.play().catch(e => console.log("Autoplay ditolak oleh browser."));
        musicToggle.textContent = '🔊';

        // 4. Mulai animasi bubble
        showBubblesSequentially();
    });

    // --- Fungsi Lightbox (Zoom Foto) ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.lightbox-close');

    document.querySelectorAll('.photo-item').forEach(photo => {
        photo.addEventListener('click', () => {
            lightbox.style.display = 'block';
            lightboxImg.src = photo.src;
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // Klik di luar gambar untuk menutup
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });

    // --- Fungsi Kontrol Musik ---
    musicToggle.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            musicToggle.textContent = '🔊';
        } else {
            music.pause();
            musicToggle.textContent = '🔇';
        }
    });

});
