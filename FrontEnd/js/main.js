/* ==========================================================================
   SUARAJALAN - MAIN JAVASCRIPT
   ========================================================================== */

(function() {
    'use strict';

    // ==========================================================================
    // 1. DATA STATISTIK DASHBOARD
    // ==========================================================================
    const dashboardStats = {
        masuk: 1240,
        diproses: 845,
        selesai: 325
    };

    function hitungTotalDanPersen() {
        const total = dashboardStats.masuk + dashboardStats.diproses + dashboardStats.selesai;
        const persenSelesai = ((dashboardStats.selesai / total) * 100).toFixed(1);
        const aktif = dashboardStats.masuk + dashboardStats.diproses;
        return { total, persenSelesai, aktif };
    }

    function updateDashboardSummary() {
        const { total, persenSelesai, aktif } = hitungTotalDanPersen();
        
        const totalLaporanElem = document.getElementById('totalLaporan');
        const tingkatSelesaiElem = document.getElementById('tingkatSelesai');
        const laporanAktifElem = document.getElementById('laporanAktif');
        
        if (totalLaporanElem) totalLaporanElem.innerText = total.toLocaleString('id-ID');
        if (tingkatSelesaiElem) tingkatSelesaiElem.innerText = persenSelesai.replace('.', ',') + '%';
        if (laporanAktifElem) laporanAktifElem.innerText = aktif.toLocaleString('id-ID');
        
        const progressMasuk = (dashboardStats.masuk / total) * 100;
        const progressProses = (dashboardStats.diproses / total) * 100;
        const progressSelesai = (dashboardStats.selesai / total) * 100;
        
        const progressMasukBar = document.querySelector('.progress-masuk');
        const progressProsesBar = document.querySelector('.progress-proses');
        const progressSelesaiBar = document.querySelector('.progress-selesai');
        
        if (progressMasukBar) progressMasukBar.style.width = `${progressMasuk}%`;
        if (progressProsesBar) progressProsesBar.style.width = `${progressProses}%`;
        if (progressSelesaiBar) progressSelesaiBar.style.width = `${progressSelesai}%`;
    }

    function easeOutCubic(x) {
        return 1 - Math.pow(1 - x, 3);
    }

    function animateNumber(element, start, end, duration = 800, suffix = '') {
        if (!element) return;
        
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(start + (end - start) * easeOutCubic(progress));
            element.innerText = currentValue.toLocaleString('id-ID') + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    function animateDashboardStats() {
        const masukElem = document.getElementById('statMasukValue');
        const prosesElem = document.getElementById('statProsesValue');
        const selesaiElem = document.getElementById('statSelesaiValue');
        
        if (masukElem) animateNumber(masukElem, 0, dashboardStats.masuk);
        if (prosesElem) animateNumber(prosesElem, 0, dashboardStats.diproses);
        if (selesaiElem) animateNumber(selesaiElem, 0, dashboardStats.selesai);
        
        setTimeout(() => {
            updateDashboardSummary();
        }, 600);
    }

    // ==========================================================================
    // 2. DIAGRAM BATANG
    // ==========================================================================
    const chartData = [
        { name: 'Jalan', value: 120 },
        { name: 'Drainase', value: 88 },
        { name: 'Penerangan', value: 45 },
        { name: 'Sampah', value: 78 },
        { name: 'Akses Disabel', value: 32 }
    ];

    const MAX_VALUE = 120;
    const CHART_HEIGHT = 230;

    function animateBars() {
        const bars = document.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            const value = chartData[index]?.value || 0;
            const heightPercent = (value / MAX_VALUE) * CHART_HEIGHT;
            
            setTimeout(() => {
                bar.style.height = `${heightPercent}px`;
            }, 200 + (index * 100));
        });
    }

    function updateChartSummary() {
        const total = chartData.reduce((sum, item) => sum + item.value, 0);
        const rataRata = (total / chartData.length).toFixed(1);
        
        let maxKategori = chartData[0];
        for (let i = 1; i < chartData.length; i++) {
            if (chartData[i].value > maxKategori.value) {
                maxKategori = chartData[i];
            }
        }
        
        const totalElem = document.getElementById('totalKategoriLaporan');
        const kategoriTerbanyakElem = document.getElementById('kategoriTerbanyakChart');
        const rataElem = document.getElementById('rataKategori');
        
        if (totalElem) animateNumber(totalElem, 0, total, 800);
        if (kategoriTerbanyakElem) kategoriTerbanyakElem.innerText = maxKategori.name;
        if (rataElem) animateNumber(rataElem, 0, parseFloat(rataRata), 800, '');
    }

    // ==========================================================================
    // 3. DATA AKTIVITAS PELAPORAN TERKINI
    // ==========================================================================
    const aktivitasData = [
        {
            id: 1,
            nama: "Ahmad Budi",
            avatarInitial: "AB",
            kategori: "Jalan",
            kategoriType: "jalan",
            lokasi: "Jl. Jamin Ginting, Medan Baru",
            deskripsi: "Ada ambalan pada aspal jalan sedalam 15cm, rawan membuat pengendara terperosok dan menyebabkan kecelakaan. Mohon segera diperbaiki.",
            tanggal: "20 Mei 2026",
            status: "Selesai",
            statusType: "selesai",
            komentar: 12,
            dukungan: 45,
            foto: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=300&fit=crop",
            verified: true
        },
        {
            id: 2,
            nama: "Ceva Dominic",
            avatarInitial: "CD",
            kategori: "Penerangan",
            kategoriType: "penerangan",
            lokasi: "Jl. Dr. Mansyur, Medan Selayang",
            deskripsi: "Lampu jalan utama mati total sepanjang 100 meter, kondisi lingkungan menjadi sangat gelap dan rawan tindak kriminalitas. Warga resah.",
            tanggal: "21 Mei 2026",
            status: "Diperbaiki",
            statusType: "proses",
            komentar: 8,
            dukungan: 27,
            foto: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=300&h=300&fit=crop",
            verified: true
        },
        {
            id: 3,
            nama: "Eka Purnama",
            avatarInitial: "EP",
            kategori: "Sampah",
            kategoriType: "sampah",
            lokasi: "Jl. Universitas, Kampus Universitas Sumatera Utara",
            deskripsi: "Tumpukan sampah liar di trotoar depan ruko kosong sudah mulai menimbulkan bau tidak sedap dan mengganggu kenyamanan pejalan kaki.",
            tanggal: "24 Mei 2026",
            status: "Diverifikasi",
            statusType: "masuk",
            komentar: 5,
            dukungan: 19,
            foto: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&h=300&fit=crop",
            verified: false
        }
    ];

    function renderAktivitas() {
        const aktivitasGrid = document.getElementById('aktivitasGrid');
        if (!aktivitasGrid) return;
        
        aktivitasGrid.innerHTML = '';
        
        aktivitasData.forEach(aktivitas => {
            const card = document.createElement('div');
            card.className = 'aktivitas-card';
            
            let statusText = aktivitas.status;
            let statusBadge = '';
            switch(aktivitas.statusType) {
                case 'masuk': statusBadge = 'masuk'; break;
                case 'proses': statusBadge = 'proses'; break;
                case 'selesai': statusBadge = 'selesai'; break;
            }
            
            let kategoriIcon = '';
            switch(aktivitas.kategoriType) {
                case 'jalan': kategoriIcon = '<i class="fa-solid fa-road"></i>'; break;
                case 'drainase': kategoriIcon = '<i class="fa-solid fa-water"></i>'; break;
                case 'sampah': kategoriIcon = '<i class="fa-solid fa-trash-alt"></i>'; break;
                case 'penerangan': kategoriIcon = '<i class="fa-solid fa-lightbulb"></i>'; break;
                case 'akses': kategoriIcon = '<i class="fa-solid fa-wheelchair"></i>'; break;
                default: kategoriIcon = '<i class="fa-solid fa-flag"></i>';
            }
            
            card.innerHTML = `
                <div class="aktivitas-card-header">
                    <div class="kategori-tag ${aktivitas.kategoriType}">
                        ${kategoriIcon}
                        <span>${aktivitas.kategori}</span>
                    </div>
                    <div class="status-tag ${statusBadge}">
                        <i class="fa-regular ${aktivitas.statusType === 'selesai' ? 'fa-circle-check' : 'fa-clock'}"></i>
                        <span>${statusText}</span>
                    </div>
                </div>
                <div class="aktivitas-card-body">
                    <div class="aktivitas-foto">
                        <img src="${aktivitas.foto}" alt="Foto laporan ${aktivitas.kategori}">
                    </div>
                    <div class="aktivitas-info">
                        <div class="pelapor-info">
                            <div class="avatar-small">${aktivitas.avatarInitial}</div>
                            <span class="pelapor-nama">${aktivitas.nama}</span>
                            ${aktivitas.verified ? '<span class="verified-badge"><i class="fa-solid fa-check-circle"></i> Terverifikasi</span>' : ''}
                        </div>
                        <div class="aktivitas-lokasi">
                            <div class="lokasi-icon"><i class="fa-solid fa-location-dot"></i></div>
                            <span class="lokasi-text">${aktivitas.lokasi}</span>
                        </div>
                        <div class="aktivitas-deskripsi">
                            <p class="deskripsi-text">${aktivitas.deskripsi}</p>
                        </div>
                        <div class="aktivitas-tanggal">
                            <i class="fa-regular fa-calendar"></i>
                            <span>Dibuat pada ${aktivitas.tanggal}</span>
                        </div>
                    </div>
                </div>
                <div class="aktivitas-card-footer">
                    <div class="aktivitas-stats">
                        <div class="stat-item"><i class="fa-regular fa-comment"></i><span>${aktivitas.komentar} komentar</span></div>
                        <div class="stat-item"><i class="fa-regular fa-thumbs-up"></i><span>${aktivitas.dukungan} dukungan</span></div>
                    </div>
                    <a href="detail-laporan.html?id=${aktivitas.id}" class="aktivitas-link">
                        <span>Lihat Detail</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            `;
            aktivitasGrid.appendChild(card);
        });
    }

    // ==========================================================================
    // 4. DATA FEED LAPORAN TERBARU
    // ==========================================================================
    const recentReportsData = [
        {
            id: 1,
            category: "Jalan Rusak",
            title: "Amblas di Jl. Merdeka Raya, lubang menganga bahayakan pengendara",
            location: "Kecamatan Pancoran, Jakarta Selatan",
            date: "2 jam yang lalu",
            status: "Diproses",
            statusType: "proses"
        },
        {
            id: 2,
            category: "Lampu Penerangan",
            title: "Lampu PJU mati total di kawasan Pasar Baru, rawan kriminalitas",
            location: "Kota Bandung, Jawa Barat",
            date: "5 jam yang lalu",
            status: "Masuk",
            statusType: "masuk"
        },
        {
            id: 3,
            category: "Trotoar Rusak",
            title: "Trotoar ambles di depan Mall, mengganggu pejalan kaki disabilitas",
            location: "Surabaya, Jawa Timur",
            date: "Semalam",
            status: "Selesai",
            statusType: "selesai"
        }
    ];

    function renderRecentReports() {
        const feedGrid = document.getElementById('recentReportsGrid');
        if (!feedGrid) return;
        
        feedGrid.innerHTML = '';
        
        recentReportsData.forEach(report => {
            const reportDiv = document.createElement('div');
            reportDiv.className = 'report-card';
            
            let statusBadgeClass = 'status-chip';
            if (report.statusType === 'proses') statusBadgeClass += ' proses';
            else if (report.statusType === 'selesai') statusBadgeClass += ' selesai';
            
            reportDiv.innerHTML = `
                <div class="report-category">
                    <span class="category-badge">${report.category}</span>
                    <span class="report-date"><i class="fa-regular fa-clock"></i> ${report.date}</span>
                </div>
                <div class="report-title">${report.title}</div>
                <div class="report-location">
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${report.location}</span>
                </div>
                <div class="report-status">
                    <span class="${statusBadgeClass}">${report.status}</span>
                    <span style="font-size:12px; color:#94a3b8;">
                        <i class="fa-regular fa-message"></i> 2 menindaklanjuti
                    </span>
                </div>
            `;
            feedGrid.appendChild(reportDiv);
        });
    }

    // ==========================================================================
    // 5. SCROLL REVEAL ANIMATION
    // ==========================================================================
    function initScrollReveal() {
        const elements = document.querySelectorAll('.workflow-card, .stat-card, .report-card, .bar-item, .aktivitas-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
        
        elements.forEach(el => {
            observer.observe(el);
        });
    }

    // ==========================================================================
    // 6. CARD CLICK HANDLERS
    // ==========================================================================
    function initCardClickHandlers() {
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            card.addEventListener('click', () => {
                navigateToPage('status.html');
            });
        });
    }

    // ==========================================================================
    // 7. PAGE TRANSITION
    // ==========================================================================
    function navigateToPage(url) {
        const transition = document.getElementById('pageTransition');
        if (transition) {
            transition.classList.add('active');
            setTimeout(() => {
                window.location.href = url;
            }, 500);
        } else {
            window.location.href = url;
        }
    }

    function initPageTransitions() {
        const allLinks = document.querySelectorAll('.nav-link, .aktivitas-btn, .insight-btn, .feed-more, .aktivitas-link');
        
        allLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href !== '#' && !href.startsWith('javascript')) {
                    e.preventDefault();
                    navigateToPage(href);
                }
            });
        });
    }

    // ==========================================================================
    // 8. NAVBAR SCROLL EFFECT (3 TAHAP)
    // ==========================================================================
    function initNavbarScroll() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;
        
        navbar.classList.add('navbar-initial');
        
        function handleScroll() {
            const scrollPosition = window.scrollY;
            const blurThreshold = 30;
            const blueThreshold = 150;
            
            if (scrollPosition > blueThreshold) {
                navbar.classList.remove('navbar-initial', 'navbar-blur');
                navbar.classList.add('navbar-blue');
            } 
            else if (scrollPosition > blurThreshold) {
                navbar.classList.remove('navbar-initial', 'navbar-blue');
                navbar.classList.add('navbar-blur');
            } 
            else {
                navbar.classList.remove('navbar-blur', 'navbar-blue');
                navbar.classList.add('navbar-initial');
            }
        }
        
        let ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        handleScroll();
    }

    // ==========================================================================
    // 9. PROFILE SECTION - LOGIN SYSTEM
    // ==========================================================================
    function initProfileSection() {
        const profileIcon = document.getElementById('profileIcon');
        const loginText = document.getElementById('loginText');
        const profileNameSpan = document.getElementById('profileName');
        
        let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        let userName = localStorage.getItem('userName') || '';
        
        function updateProfileDisplay() {
            if (isLoggedIn && userName) {
                loginText.style.display = 'none';
                profileNameSpan.textContent = userName;
                profileNameSpan.style.display = 'inline';
                profileIcon.href = '#';
            } else {
                loginText.style.display = 'inline';
                profileNameSpan.style.display = 'none';
                profileIcon.href = '#';
            }
        }
        
        function showLoginModal() {
            const nama = prompt('Masukkan nama Anda untuk login:', '');
            if (nama && nama.trim() !== '') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userName', nama.trim());
                isLoggedIn = true;
                userName = nama.trim();
                updateProfileDisplay();
                alert(`Selamat datang, ${userName}!`);
            }
        }
        
        function handleLogout() {
            if (isLoggedIn) {
                if (confirm(`Apakah Anda ingin logout, ${userName}?`)) {
                    localStorage.removeItem('isLoggedIn');
                    localStorage.removeItem('userName');
                    isLoggedIn = false;
                    userName = '';
                    updateProfileDisplay();
                    alert('Anda telah logout.');
                }
            } else {
                showLoginModal();
            }
        }
        
        const profileSection = document.getElementById('profileSection');
        if (profileSection) {
            profileSection.addEventListener('click', handleLogout);
        }
        
        updateProfileDisplay();
    }

    // ==========================================================================
    // 10. SET STATIC VALUES & START ANIMATIONS
    // ==========================================================================
    function setStaticValues() {
        const masukElem = document.getElementById('statMasukValue');
        const prosesElem = document.getElementById('statProsesValue');
        const selesaiElem = document.getElementById('statSelesaiValue');
        
        if (masukElem) masukElem.innerText = '0';
        if (prosesElem) prosesElem.innerText = '0';
        if (selesaiElem) selesaiElem.innerText = '0';
        
        const totalElem = document.getElementById('totalKategoriLaporan');
        const rataElem = document.getElementById('rataKategori');
        if (totalElem) totalElem.innerText = '0';
        if (rataElem) rataElem.innerText = '0';
        
        const totalLaporanElem = document.getElementById('totalLaporan');
        const tingkatSelesaiElem = document.getElementById('tingkatSelesai');
        const laporanAktifElem = document.getElementById('laporanAktif');
        
        if (totalLaporanElem) totalLaporanElem.innerText = '0';
        if (tingkatSelesaiElem) tingkatSelesaiElem.innerText = '0%';
        if (laporanAktifElem) laporanAktifElem.innerText = '0';
    }

    // ==========================================================================
    // 11. INITIALIZATION
    // ==========================================================================
    function init() {
        setStaticValues();
        renderRecentReports();
        renderAktivitas();
        initCardClickHandlers();
        initScrollReveal();
        initNavbarScroll();
        initProfileSection();
        initPageTransitions();
        
        setTimeout(() => {
            animateDashboardStats();
            animateBars();
            updateChartSummary();
        }, 300);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();