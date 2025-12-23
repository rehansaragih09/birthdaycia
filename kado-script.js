// --- 1. SETUP FOTO & TEKS ZONK ---
const daftarFotoZonk = [
    "img/3.jpeg",
    "img/5.jpeg",
    "img/7.jpeg"
];
const daftarTeksZonk = ["Masih ZONK wleee! 🤪", "Rehan bilang bukan ini! 🎅", "Coba lagi ya maniss! 🤣", "Bukan yang iniii! 🙈"];

// --- 2. ACAK POSISI KOTAK ---
let isiKotak = ['WIN', 'ZONK', 'ZONK', 'ZONK'];
function acakPosisi(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
isiKotak = acakPosisi(isiKotak);
const boxes = document.querySelectorAll('.mystery-box');

// --- 3. EVENT LISTENER KOTAK ---
boxes.forEach((box, index) => {
    box.addEventListener('click', function() {
        const tipe = isiKotak[index];
        bukaKotak(box, tipe);
    });
});

function bukaKotak(box, tipe) {
    if (box.classList.contains('terbuka')) return;
    box.classList.add('terbuka');

    if (tipe === 'ZONK') {
        // AUDIO ZONK
        var sfxZonk = new Audio('musik/zonk.mpeg'); 
        sfxZonk.play();

        const wadah = box.querySelector('.wadah');
        wadah.innerHTML = "🪨"; 
        tampilkanModalZonk();
    } else {
        // AUDIO MENANG
        var sfxWin = new Audio('musik/win.mpeg'); 
        sfxWin.play();

        confetti({ particleCount: 250, spread: 100, origin: { y: 0.6 } });
        document.getElementById('box-container').style.display = 'none';
        document.getElementById('judul-utama').style.display = 'none';
        document.getElementById('sub-judul').style.display = 'none';
        document.getElementById('hadiah-asli').classList.remove('hidden');
        
        setTimeout(() => {
            alert("Selamat! Kamu dapat 4 Voucher Spesial. Kamu harus KLAIM SEMUANYA ya! 🎁");
        }, 500);
    }
}

function tampilkanModalZonk() {
    const modal = document.getElementById('modal-zonk');
    const imgZonk = document.getElementById('img-zonk');
    const textZonk = document.getElementById('text-zonk');
    const randomFoto = daftarFotoZonk[Math.floor(Math.random() * daftarFotoZonk.length)];
    const randomTeks = daftarTeksZonk[Math.floor(Math.random() * daftarTeksZonk.length)];
    imgZonk.src = randomFoto;
    textZonk.innerText = randomTeks;
    modal.classList.remove('hidden');
}

function tutupModal() {
    document.getElementById('modal-zonk').classList.add('hidden');
}

// --- 4. TOMBOL KABUR (PRANK) ---
let tombolLariCount = 0;
function tombolKabur(btn) {
    if (btn.classList.contains('diklaim')) return;
    if (tombolLariCount >= 5) return; 
    const x = Math.random() * 200 - 100; 
    const y = Math.random() * 200 - 100; 
    btn.style.transform = `translate(${x}px, ${y}px)`;
    tombolLariCount++;
}

// --- 5. LOGIKA KLAIM (REVISI: LEBIH TENANG/CALM) ---
let jumlahKlaim = 0; 
const totalVoucher = 4; 

function berhasilKlaim(btn) {
    // Cek dulu, kalau tombol ini sudah diklaim, hentikan fungsi
    if (btn.classList.contains('diklaim')) return;

    // 1. Ubah tampilan tombol jadi 'Milikmu'
    btn.style.transform = "translate(0, 0)";
    btn.innerText = "✅ TERKLAIM";
    btn.classList.add('diklaim'); 
    
    // 2. Tambah hitungan klaim
    jumlahKlaim++;

    // 3. Cek apakah semua sudah diklaim?
    if (jumlahKlaim === totalVoucher) {
        // Beri jeda 500ms agar tombol berubah warna dulu, baru alert muncul
        setTimeout(() => {
            alert("Yeay! Semua hadiah sudah diamankan! 🎄🎅\nSekarang lanjut ke kejutan terakhir yuk...");
            
            // Munculkan tombol lanjut ke galeri foto
            const aksesGaleri = document.getElementById('akses-galeri');
            aksesGaleri.classList.remove('hidden');
            aksesGaleri.scrollIntoView({behavior: "smooth"});
        }, 500);
    } 
    
    // BAGIAN ELSE YANG MENGGANGGU SUDAH DIHAPUS
    // Jadi tidak ada alert "Masih ada sisa voucher"
}

// Fungsi pindah halaman manual
function keHalamanFoto() {
    window.location.href = "foto.html";
}