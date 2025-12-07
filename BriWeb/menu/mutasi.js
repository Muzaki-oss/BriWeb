// Data dummy mutasi
const transactions = [
    { date: "2025-11-11", title: "Transfer ke Budi", subtitle: "BRIVA", amount: -250000, type: "debit" },
    { date: "2025-11-10", title: "Gaji Bulanan", subtitle: "PT Maju Jaya", amount: 5000000, type: "credit" },
    { date: "2025-11-09", title: "Bayar Listrik", subtitle: "PLN", amount: -185000, type: "debit" },
    { date: "2025-11-08", title: "Top Up GoPay", subtitle: "Via BRImo", amount: -100000, type: "debit" },
    { date: "2025-11-07", title: "Penarikan Tunai", subtitle: "ATM BRI", amount: -500000, type: "debit" },
    { date: "2025-11-06", title: "Cashback Promo", subtitle: "BRImo Reward", amount: 50000, type: "credit" },
];

// Format rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

// Render transaksi
const renderTransactions = (data) => {
    const list = document.getElementById('transaction-list');
    list.innerHTML = '';

    if (data.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <div style="font-size: 48px; opacity: 0.3;">📭</div>
                <p>Tidak ada transaksi ditemukan</p>
            </div>`;
        return;
    }

    data.forEach(t => {
        const item = document.createElement('div');
        item.className = `transaction-item ${t.type}`;
        item.innerHTML = `
            <div class="transaction-icon">
                ${t.type === 'debit' ? '↓' : '↑'}
            </div>
            <div class="transaction-details">
                <div class="transaction-title">${t.title}</div>
                <div class="transaction-subtitle">${t.subtitle} • ${t.date}</div>
            </div>
            <div class="transaction-amount">
                ${t.type === 'debit' ? '-' : ''}${formatRupiah(Math.abs(t.amount))}
            </div>
        `;
        list.appendChild(item);
    });
};

// Filter & Search
const applyFilters = () => {
    const from = document.getElementById('from-date').value;
    const to = document.getElementById('to-date').value;
    const type = document.getElementById('transaction-type').value;
    const search = document.getElementById('search-transaction').value.toLowerCase();

    let filtered = transactions.filter(t => {
        const inDateRange = (!from || t.date >= from) && (!to || t.date <= to);
        const matchType = type === 'all' || t.type === type;
        const matchSearch = t.title.toLowerCase().includes(search) || t.subtitle.toLowerCase().includes(search);
        return inDateRange && matchType && matchSearch;
    });

    renderTransactions(filtered);
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderTransactions(transactions);

    // Filter changes
    ['from-date', 'to-date', 'transaction-type'].forEach(id => {
        document.getElementById(id).addEventListener('change', applyFilters);
    });

    // Search with debounce
    let searchTimeout;
    document.getElementById('search-transaction').addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(applyFilters, 300);
    });

    // Download PDF (simulasi)
    document.querySelector('.download-btn').addEventListener('click', () => {
        alert('Fitur unduh PDF akan segera tersedia!');
    });

    // Back button
    document.querySelector('.back-btn').addEventListener('click', () => {
        history.back();
    });
});