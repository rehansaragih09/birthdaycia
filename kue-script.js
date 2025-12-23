let sudahTiup = false;

function tiupLilin() {
    if (sudahTiup) return;
    sudahTiup = true;

    // 1. Visual
    document.querySelector('.api').style.display = 'none';
    document.querySelector('.asap').classList.add('asap-naik');
    document.getElementById('judul').innerText = "Happy Birthday Mett! 🥳";
    document.getElementById('judul').classList.add('teks-joget'); 
    document.getElementById('subjudul').innerText = "Yeaaay! Panjang umur & sehat selalu ya!";
    document.querySelector('.kue').classList.add('kue-lompat');

    // --- SOUND EFFECT (Tiup Lilin) ---
    // Pastikan ada file 'musik/tiup.mp3'
    var sfx = new Audio('musik/kue.mpeg'); 
    sfx.play();

    // 2. Confetti
    mainkanConfetti();

    // 3. Balon
    setInterval(buatSatuBalon, 300);

    // 4. Tombol Lanjut
    setTimeout(() => {
        const tombol = document.getElementById('tombol-lanjut');
        tombol.classList.remove('hidden');
        tombol.classList.add('tampil');
    }, 2500); 
}

function buatSatuBalon() {
    const balon = document.createElement('div');
    balon.classList.add('balon');
    const warnaBalon = ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', '#a29bfe', '#fd79a8']; 
    const warnaAcak = warnaBalon[Math.floor(Math.random() * warnaBalon.length)];
    balon.style.backgroundColor = warnaAcak;
    balon.style.left = Math.random() * 100 + 'vw';
    const durasi = Math.random() * 4 + 4; 
    balon.style.animationDuration = durasi + 's';
    document.body.appendChild(balon);
    setTimeout(() => { balon.remove(); }, (durasi + 1) * 1000);
}

function mainkanConfetti() {
    var count = 200;
    var defaults = { origin: { y: 0.7 } };
    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * particleRatio) }));
    }
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
}

function lanjutKado() {
    window.location.href = "ucapan.html";
}