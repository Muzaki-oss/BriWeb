const logoutBtn = document.getElementById('logout-btn');
const sidebar = document.getElementById('sidebar');
const menuItems = document.querySelectorAll('.menu-item');
const actionBtns = document.querySelectorAll('.action-btn');

logoutBtn.addEventListener('click', () => {
    Swal.fire({
        title: 'Konfirmasi Logout',
        text: 'Apakah Anda yakin ingin keluar dari dashboard?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, Keluar',
        cancelButtonText: 'Batal',
        confirmButtonColor: '#4f46e5',
        preConfirm: () => {
            window.location.href = 'index.html';
        }
    }).then(result => {
        if (result.isConfirmed) {
            Swal.fire({ title: 'Berhasil Logout!', icon: 'success', timer: 1500, showConfirmButton: false });
        }
    });
});
menuItems.addEventListener('click', () => {
    Swal.fire({
        title: 'Notifikasi Terbaru',
        html: '<ul style="text-align:left;list-style:disc;margin-left:20px">' +
            '<li>Pesanan baru #SP-1030 telah masuk</li>' +
            '<li>Pelanggan baru: <b>Dewi</b></li>' +
            '<li>Stok kertas A4 hampir habis</li>' +
            '</ul>',
        icon: 'info',
        confirmButtonText: 'Tutup',
        confirmButtonColor: '#4f46e5'
    });
});

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('collapsed');
}

function showSection(section) {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    event.target.closest('.menu-item').classList.add('active');

    // alert(`Navigasi ke: ${section}`);
}

// function logout() {
//     if (confirm('Apakah Anda yakin ingin keluar?')) {
//         alert('Logout berhasil!');
//     }
// }

// Tambahkan efek hover pada tombol aksi
// const actionBtns = document.querySelectorAll('.action-btn');
actionBtns.forEach(btn => {
    btn.addEventListener('click', function () {
        const actionText = this.querySelector('.action-text').textContent;
        // alert(`Anda mengklik: ${actionText}`);
    });
});