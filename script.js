// function untuk menggabungkan dua teks
function gabung(teks1, teks2) {
    return teks1 + " " + teks2;
}

// function untuk ambil input dan tampilkan hasil
function inputDanGabung() {
    let kata1 = prompt("Masukkan kata pertama:");
    let kata2 = prompt("Masukkan kata kedua:");

    let hasil = gabung(kata1, kata2);

    alert("Hasil gabungan: " + hasil);
}