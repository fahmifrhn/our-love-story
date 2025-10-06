document.addEventListener('DOMContentLoaded', () => {

    // =======================================================
    // BAGIAN 1: LOGIKA UNTUK HALAMAN LOGIN (index.html)
    // =======================================================
    
    // Cek apakah form login ada di halaman ini
    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const errorMessage = document.getElementById('error-message');

        // --- GANTI USERNAME & PASSWORD DI SINI ---
        const CORRECT_USERNAME = "fafiz15"; // Ganti dengan username pilihanmu
        const CORRECT_PASSWORD = "15062024"; // Ganti dengan password spesial kalian (misal: tgl jadian)

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah form mengirim data ke server

            const username = usernameInput.value;
            const password = passwordInput.value;

            // Cek apakah username dan password benar
            if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
                // Jika benar, arahkan ke halaman galeri
                window.location.href = 'gallery.html';
            } else {
                // Jika salah, tampilkan pesan error
                errorMessage.textContent = 'Oops! The magic words are incorrect.';
                errorMessage.classList.add('show');
                
                // Tambahkan efek getar pada form
                const loginBox = document.querySelector('.login-box');
                loginBox.style.animation = 'shake 0.5s';

                // Hapus animasi setelah selesai agar bisa bergetar lagi
                setTimeout(() => {
                    loginBox.style.animation = '';
                }, 500);
            }
        });
    }


    // =======================================================
    // BAGIAN 2: LOGIKA UNTUK HALAMAN GALERI (gallery.html)
    // =======================================================

    // Cek apakah galeri foto ada di halaman ini
    const gallery = document.getElementById('gallery');
    
    if (gallery) {
        // --- DEKLARASI ELEMEN GALERI ---
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const closeButton = document.querySelector('.close-button');
        const photoUpload = document.getElementById('photoUpload');
        const captionInput = document.getElementById('captionInput');
        const addPhotoButton = document.getElementById('addPhotoButton');
        const music = document.getElementById('background-music');
        const musicToggleBtn = document.getElementById('music-toggle-btn');
        const themeToggleBtn = document.getElementById('theme-toggle-btn');
        const body = document.body;
        const anniversaryTracker = document.getElementById('anniversary-tracker');
        const openLetterBtn = document.getElementById('open-letter-btn');
        const closeLetterBtn = document.getElementById('close-letter-btn');
        const loveLetterPage = document.getElementById('love-letter');
        const sendMessageBtn = document.getElementById('send-message-btn');
        const messageInput = document.getElementById('message-input');
        const nameInput = document.getElementById('name-input');
        const messageDisplayArea = document.getElementById('message-display-area');

        // --- DATA AWAL & STATE ---
        let photos = [];
        const savedPhotos = JSON.parse(localStorage.getItem('ourPhotos'));
            if (savedPhotos && savedPhotos.length > 0) {
                photos = savedPhotos;
            }
        let messages = JSON.parse(localStorage.getItem('messages')) || [];
        let isPlaying = false;

        // --- FUNGSI-FUNGSI GALERI ---
        // KODE BARU
        function renderGallery() {
            // Kosongkan galeri setiap kali fungsi dipanggil
            gallery.innerHTML = '';

            // Cek apakah ada foto di dalam array
            if (photos.length === 0) {
                // Jika tidak ada foto, tampilkan kalimat
                gallery.innerHTML = '<p class="empty-gallery-message">Belum ada kenangan, yuk upload foto kita! 📸</p>';
            } else {
                // Jika ada foto, tampilkan semua foto seperti biasa
                photos.forEach((photo, index) => {
                    const photoItem = document.createElement('div');
                    photoItem.classList.add('photo-item');
                    photoItem.style.animationDelay = `${index * 100}ms`;
                    photoItem.innerHTML = `
                        <img src="${photo.src}" alt="Photo ${index + 1}">
                        <div class="caption">${photo.caption}</div>
                        <span class="delete-btn" data-index="${index}">&times;</span> 
                    `;
                    photoItem.querySelector('img').addEventListener('click', () => openLightbox(index));
                    gallery.appendChild(photoItem);
                });
            }
        }
        function openLightbox(index) {
            lightbox.style.display = 'flex';
            lightboxImg.src = photos[index].src;
            lightboxCaption.textContent = photos[index].caption;
        }

        function closeLightbox() {
            lightbox.style.display = 'none';
        }

        function savePhotosToLocalStorage() {
            localStorage.setItem('ourPhotos', JSON.stringify(photos));
        }

        function updateAnniversary() {
            const anniversaryDate = new Date(2024, 5, 15);
            const today = new Date();
            const timeDiff = today.getTime() - anniversaryDate.getTime();
            const daysTogether = Math.floor(timeDiff / (1000 * 3600 * 24));
            anniversaryTracker.innerHTML = `Kita udah bareng selama <strong>${daysTogether}</strong> hari 💞`;
        }

        const applyTheme = (theme) => {
            if (theme === 'dark') {
                body.classList.add('dark-mode');
                themeToggleBtn.textContent = '☀️';
            } else {
                body.classList.remove('dark-mode');
                themeToggleBtn.textContent = '🌙';
            }
        };

        function displayMessages() {
            messageDisplayArea.innerHTML = '<h3>Sweet Notes From You:</h3>';
            if (messages.length === 0) {
                messageDisplayArea.innerHTML += '<p><em>Belum ada pesan. Jadilah yang pertama!</em></p>';
            }
            messages.forEach(msg => {
                const messageItem = document.createElement('div');
                messageItem.classList.add('message-item');
                messageItem.innerHTML = `<p>"${msg.text}"</p><span class="author">- ${msg.author}</span>`;
                messageDisplayArea.appendChild(messageItem);
            });
        }

        function savePhotosToLocalStorage() {
            localStorage.setItem('ourPhotos', JSON.stringify(photos));
        }

        // --- EVENT LISTENERS GALERI ---
        closeButton.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

        addPhotoButton.addEventListener('click', () => {
            const file = photoUpload.files[0];
            const caption = captionInput.value;
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    photos.push({ src: e.target.result, caption: caption || 'A beautiful new memory.' });
                    renderGallery();
                    savePhotosToLocalStorage();
                    photoUpload.value = '';
                    captionInput.value = '';
                }
                reader.readAsDataURL(file);
            } else {
                alert("Please select a photo to upload.");
            }
        });

        // Listener untuk menampilkan nama file pada tombol upload kustom
        photoUpload.addEventListener('change', () => {
            const fileNameSpan = document.getElementById('file-name');
            if (photoUpload.files.length > 0) {
                fileNameSpan.textContent = photoUpload.files[0].name;
            } else {
                fileNameSpan.textContent = 'No file chosen';
            }
        });

        // Listener untuk tombol hapus foto (menggunakan event delegation)
        gallery.addEventListener('click', (e) => {
            // Cek apakah yang diklik adalah tombol hapus
            if (e.target.classList.contains('delete-btn')) {
                // Konfirmasi sebelum menghapus
                const isConfirmed = confirm('Are you sure you want to delete this memory?');
                if (isConfirmed) {
                    const indexToDelete = e.target.getAttribute('data-index');
                    // Hapus foto dari array 'photos'
                    photos.splice(indexToDelete, 1);
                    // Tampilkan ulang galeri
                    renderGallery();
                    savePhotosToLocalStorage();
                }
            }
        });

        document.querySelectorAll('.nav-link').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
            });
        });

        musicToggleBtn.addEventListener('click', () => {
            if (isPlaying) {
                music.pause();
                musicToggleBtn.textContent = '▶️';
            } else {
                music.play();
                musicToggleBtn.textContent = '⏸️';
            }
            isPlaying = !isPlaying;
        });

        themeToggleBtn.addEventListener('click', () => {
            let newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(newTheme);
            localStorage.setItem('theme', newTheme);
        });

        openLetterBtn.addEventListener('click', () => loveLetterPage.classList.add('visible'));
        closeLetterBtn.addEventListener('click', () => loveLetterPage.classList.remove('visible'));

        sendMessageBtn.addEventListener('click', () => {
            const text = messageInput.value.trim();
            const author = nameInput.value.trim() || 'Anonymous';
            if (text) {
                messages.push({ text, author });
                localStorage.setItem('messages', JSON.stringify(messages));
                displayMessages();
                messageInput.value = '';
                nameInput.value = '';
            } else {
                alert('Please write a message first!');
            }
        });

        // --- INISIALISASI HALAMAN GALERI ---
        const savedTheme = localStorage.getItem('theme') || 'light';
        applyTheme(savedTheme);
        AOS.init({ duration: 800, once: true });
        updateAnniversary();
        setInterval(updateAnniversary, 3600000);
        renderGallery();
        displayMessages();
    }
});