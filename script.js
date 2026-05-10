        // Navigation
        function navigateTo(page) {
            document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
            document.getElementById('page-' + page).classList.add('active');

            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-links a[data-page="${page}"]`);
            if(activeLink) activeLink.classList.add('active');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Mobile Menu
        function toggleMobileMenu() {
            const menu = document.getElementById('mobileMenu');
            const hamburger = document.getElementById('hamburger');
            menu.classList.toggle('show');
            hamburger.classList.toggle('active');
        }

        function closeMobileMenu() {
            document.getElementById('mobileMenu').classList.remove('show');
            document.getElementById('hamburger').classList.remove('active');
        }

        // Store Hours Logic
        function checkStoreHours() {
            const btn = document.getElementById('hoursStatusBtn');
            if (!btn) return;
            
            const day = new Date().getDay(); // 0=Sun, 6=Sat
            if (day === 0) {
                btn.style.background = '#888';
                btn.innerHTML = '<i class="fas fa-circle" style="font-size:0.5rem"></i> Closed Today';
            } else {
                btn.style.background = '#22c55e';
                btn.innerHTML = '<i class="fas fa-circle" style="font-size:0.5rem"></i> Open Today';
            }
        }

        // Scroll Effects
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            const backToTop = document.getElementById('backToTop');

            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }

            // Animate on scroll
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    el.classList.add('visible');
                }
            });
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            checkStoreHours();

            // Trigger initial animations
            setTimeout(() => {
                document.querySelectorAll('.animate-on-scroll').forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight) {
                        el.classList.add('visible');
                    }
                });
            }, 100);
        });