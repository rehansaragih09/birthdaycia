// --- BAGIAN 1: FUNGSI LOGIN & PLAY MUSIK ---
function masukWebsite() {
    // 1. Ambil Nama (Opsional)
    var namaInput = document.getElementById('nama-user').value;
    if (namaInput) {
        document.getElementById('sapaan').innerText = "Hai, " + namaInput + "! ❄️";
    }

    // 2. MAINKAN MUSIK (Kunci utamanya di sini)
    var audio = document.getElementById('lagu');
    audio.play().then(() => {
        console.log("Musik berhasil diputar!");
    }).catch(error => {
        console.log("Musik gagal diputar otomatis: " + error);
    });

    // 3. Hilangkan Layar Login dengan Efek Fade Out
    var overlay = document.getElementById('overlay-login');
    overlay.style.opacity = '0';
    
    // Hapus elemen overlay dari HTML setelah animasi selesai (1 detik)
    setTimeout(function() {
        overlay.style.display = 'none';
    }, 1000);
}

// --- BAGIAN 2: TOMBOL BUKA KADO (PINDAH HALAMAN) ---
document.getElementById('btn-buka').addEventListener('click', function() {
    this.innerText = "Menyiapkan Kue Ulang Tahun... 🎂";
    
    setTimeout(function() {
        document.body.classList.add('hilang'); 
        window.location.href = "kue.html"; 
    }, 3000);
});

// --- BAGIAN 3: EFEK SALJU (Tetap ada) ---
function buatSalju() {
    const elemen = document.createElement('div');
    const bentuk = ['❄️', '❅', '❆', '✨']; 
    const acak = Math.floor(Math.random() * bentuk.length);
    elemen.innerText = bentuk[acak];
    elemen.classList.add('salju');
    elemen.style.position = 'fixed'; // Pastikan fixed biar ngambang
    elemen.style.top = '-50px';
    elemen.style.color = 'white';
    elemen.style.zIndex = '1';
    elemen.style.opacity = '0.8';
    elemen.style.animation = 'jatuh linear forwards'; // Pastikan animasi di CSS ada
    
    elemen.style.left = Math.random() * 100 + 'vw';
    elemen.style.animationDuration = Math.random() * 5 + 3 + 's';
    elemen.style.fontSize = Math.random() * 15 + 10 + 'px';
    
    document.body.appendChild(elemen);
    setTimeout(() => { elemen.remove(); }, 8000);
}
setInterval(buatSalju, 200);

// Tambahkan Keyframe Salju lewat JS (Jaga-jaga kalau CSS lupa)
const styleSheet = document.createElement("style");
styleSheet.innerText = `@keyframes jatuh { 0% { transform: translateY(0); } 100% { transform: translateY(110vh); } }`;
document.head.appendChild(styleSheet);