document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = 'var(--nav-height)';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.padding = '20px';
                navLinks.style.background = 'var(--bg-dark)';
                navLinks.style.backdropFilter = 'blur(12px)';
                navLinks.style.borderBottom = '1px solid var(--glass-border)';
            }
        });
    }

    // Cart Functionality (Mock)
    const cartBtn = document.querySelectorAll('.btn-add-cart');
    const cartCount = document.getElementById('cart-count');
    let count = 0;

    cartBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            if (cartCount) {
                cartCount.innerText = count;

                // Visual Feedback
                btn.innerText = 'Added!';
                btn.style.borderColor = 'var(--secondary)';
                btn.style.color = 'var(--secondary)';

                setTimeout(() => {
                    btn.innerText = 'Add to Cart';
                    btn.style.borderColor = 'var(--glass-border)';
                    btn.style.color = 'var(--text-main)';
                }, 1500);
            }
        });
    });

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Offset for fixed nav
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple Intersection Observer for Fade-in Effect
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = '0.6s ease-out';
        observer.observe(card);
    });

    // Product Filtering Logic
    const filterOptions = document.querySelectorAll('.filter-option');
    const productGrid = document.getElementById('main-product-grid');

    if (filterOptions.length > 0 && productGrid) {
        filterOptions.forEach(option => {
            option.addEventListener('click', () => {
                const category = option.getAttribute('data-category');
                if (!category) return;

                // Update UI of filters
                filterOptions.forEach(opt => {
                    const cb = opt.querySelector('input[type="checkbox"]');
                    if (cb) cb.checked = false;
                });
                const currentCb = option.querySelector('input[type="checkbox"]');
                if (currentCb) currentCb.checked = true;

                // Filter Products
                const cards = productGrid.querySelectorAll('.product-card');
                cards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Size Selection Logic
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});
