document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container');
    const registerBtn = document.getElementById('register');
    const loginBtn = document.getElementById('login');
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    // Kredensial yang benar (dalam praktik nyata, ini harus di backend)
    const validCredentials = {
        email: 'user@brimo.com',
        password: 'brimo123'
    };

    // Toggle antara login dan register
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            if (container) container.classList.add('active');
        });
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (container) container.classList.remove('active');
        });
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            const submitBtn = loginForm.querySelector('button[type="submit"]');

            // Reset error message
            if (errorMessage) errorMessage.style.display = 'none';

            // Validasi input kosong
            if (!email || !password) {
                showError('⚠️ Email dan password harus diisi!');
                return;
            }

            // Validasi format email sederhana
            if (!isValidEmail(email)) {
                showError('⚠️ Format email tidak valid!');
                return;
            }

            // Validasi kredensial
            if (email === validCredentials.email && password === validCredentials.password) {
                // Login berhasil
                loginSuccess(submitBtn);
            } else {
                // Login gagal
                loginFailed();
            }
        });
    }

    // Fungsi untuk validasi email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Fungsi untuk menampilkan error
    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
        }

        // Shake animation
        if (loginForm) {
            loginForm.style.animation = 'shake 0.5s';
            setTimeout(() => {
                loginForm.style.animation = '';
            }, 500);
        }
    }

    // Fungsi ketika login berhasil
    function loginSuccess(submitBtn) {
        const originalText = submitBtn ? submitBtn.textContent : '';

        if (submitBtn) {
            submitBtn.textContent = '✓ Login Berhasil!';
            submitBtn.disabled = true;
            submitBtn.style.backgroundColor = '#4CAF50';
        }

        // Simpan session (opsional untuk keamanan)
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userEmail', validCredentials.email);

        // Redirect ke dashboard setelah delay
        setTimeout(() => {
            window.location.href = 'bank.html';
        }, 1000);
    }

    // Fungsi ketika login gagal
    function loginFailed() {
        showError('❌ Email atau password salah. <b>Silakan coba lagi!');

        // Clear password field untuk keamanan
        const passwordField = document.getElementById('loginPassword');
        if (passwordField) {
            passwordField.value = '';
            passwordField.focus();
        }

        // Tambah attempt counter (opsional)
        let attempts = parseInt(sessionStorage.getItem('loginAttempts') || '0');
        attempts++;
        sessionStorage.setItem('loginAttempts', attempts.toString());

        // Blokir setelah 5 kali gagal (opsional)
        if (attempts >= 5) {
            showError('🚫 Terlalu banyak percobaan gagal. Akun sementara diblokir.');
            if (loginForm) {
                const submitBtn = loginForm.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        sessionStorage.setItem('loginAttempts', '0');
                    }, 30000); // Blokir 30 detik
                }
            }
        }
    }

    // Tambahan: Proteksi halaman bank.html (letakkan di bank.html)
    // Uncomment kode ini dan taruh di file bank.html

    if (window.location.pathname.includes('bank.html')) {
        const isLoggedIn = sessionStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            // Redirect kembali ke login jika belum login
            window.location.href = 'index.html';
        }
    }

});