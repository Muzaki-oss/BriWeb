// Fungsi buka peta (simulasi)
function openMap(location) {
    const query = encodeURIComponent(location + " BRI");
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
}

// Tombol kembali
document.querySelector('.back-btn').addEventListener('click', () => {
    history.back();
});

// Periksa pembaruan (simulasi)
document.querySelector('.btn-update').addEventListener('click', () => {
    alert('Tidak ada pembaruan tersedia. Anda sudah menggunakan versi terbaru!');
});