document.getElementById('btn-buka').addEventListener('click', function() {
    var audio = document.getElementById('lagu');
    audio.play();

    this.innerText = "Menyiapkan Kue Ulang Tahun... 🎂";
    
    setTimeout(function() {
        document.body.classList.add('hilang'); 
        window.location.href = "kue.html"; 
    }, 3000);
});