// ambil form
const formEkskul = document.getElementById('form-ekskul');

// tempat list siswa
const listPeserta = document.getElementById('list-peserta');

// tempat error
const errorMsg = document.getElementById('error-msg');


// fungsi kasih warna border ekskul
function setWarnaEkskul(card, ekskul) {

    card.classList.remove("coding", "jurnalistik", "pmr");

    const e = ekskul.toLowerCase();

    if (e.includes("coding")) {
        card.classList.add("coding");
    } 
    else if (e.includes("jurnalistik")) {
        card.classList.add("jurnalistik");
    } 
    else if (e.includes("pmr") || e.includes("palang merah")) {
        card.classList.add("pmr");
    }
}


// kalau form disubmit
formEkskul.addEventListener('submit', function(event) {

    event.preventDefault();

    const nama = document.getElementById('namaSiswa').value.trim();
    const nisn = document.getElementById('nisn').value.trim();
    const ekskul = document.getElementById('pilihanEkskul').value;


    if (!/^\d{10}$/.test(nisn)) {

        errorMsg.textContent = 'NISN tidak valid! Harus 10 digit angka.';
        errorMsg.classList.replace('error-hidden', 'error-visible');
        return;
    }

    errorMsg.classList.replace('error-visible', 'error-hidden');


    const emptyState = document.querySelector('.empty-list');
    if (emptyState) emptyState.remove();


    const cardSiswa = document.createElement('div');
    cardSiswa.classList.add('card-siswa');

    setWarnaEkskul(cardSiswa, ekskul);


    // isi card (lebih clean + teks hitam default)
    cardSiswa.innerHTML = `

        <h4 style="color:#000; margin-bottom:5px;">${nama}</h4>

        <p style="color:#000;"><strong>NISN:</strong> ${nisn}</p>

        <p style="color:#000;"><strong>Ekskul:</strong> ${ekskul}</p>

        <button class="hapus-btn">delete</button>

    `;


    // tombol delete
    const btnHapus = cardSiswa.querySelector('.hapus-btn');

    btnHapus.addEventListener('click', function() {
        cardSiswa.remove();
    });


    listPeserta.appendChild(cardSiswa);

    formEkskul.reset();

});