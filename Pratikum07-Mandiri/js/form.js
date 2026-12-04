function tentukanStatus(nilai) {
    if (nilai >= 60) {
        return "Lulus";
    }
    return "Tidak Lulus";
}

function tampilkanHasil(pesan, kelas) {
    const hasil = document.getElementById("hasil");
    hasil.textContent = pesan;
    hasil.className = "tampil " + kelas;
}

function prosesNilai() {
    const nama = document.getElementById("nama").value.trim();
    const nilaiText = document.getElementById("nilai").value.trim();

    if (nama === "") {
        tampilkanHasil("Nama wajib diisi.", "error");
        return;
    }

    if (nilaiText === "") {
        tampilkanHasil("Nilai wajib diisi.", "error");
        return;
    }

    const nilai = Number(nilaiText);

    if (isNaN(nilai) || nilai < 0 || nilai > 100) {
        tampilkanHasil("Nilai harus berada pada rentang 0–100.", "error");
        return;
    }

    const status = tentukanStatus(nilai);
    const kelas = status === "Lulus" ? "lulus" : "tidak-lulus";
    tampilkanHasil(nama + " bahwa nilai kamu adalah:  " + nilai + " kamu sekarang dinyatakan " + status, kelas);
}
document.getElementById("btnProses").addEventListener("click", prosesNilai);