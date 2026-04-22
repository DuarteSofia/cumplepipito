document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       1. MODO CLARO / OSCURO (TEMA)
       ========================================= */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    const savedTheme = localStorage.getItem('nuri-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('nuri-theme', newTheme);
        });
    }

    /* =========================================
       2. ACORDEÓN PARA PREGUNTAS FRECUENTES (FAQ)
       ========================================= */
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const activeHeader = document.querySelector('.accordion-header.active');
            
            // Si hay uno abierto distinto al que tocamos, lo cierra
            if (activeHeader && activeHeader !== header) {
                activeHeader.classList.remove('active');
                activeHeader.nextElementSibling.style.maxHeight = null;
            }

            // Alterna el estado del actual
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    /* =========================================
       3. FONDO ESPACIAL INTERACTIVO (CANVAS API)
       ========================================= */
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let stars = [];

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initStars();
    }

    function initStars() {
        stars = [];
        const numStars = Math.floor((width * height) / 2000); 
        
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5,
                speed: Math.random() * 0.5 + 0.1,
                alpha: Math.random()
            });
        }
    }

    function animateStars() {
        ctx.clearRect(0, 0, width, height);
        
        // Obtener el tema actual para saber si pintar estrellas blancas o negras
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            // Si es tema claro pintamos las estrellas grises oscuras, sino blancas
            ctx.fillStyle = currentTheme === 'light' ? `rgba(0, 0, 0, ${star.alpha})` : `rgba(255, 255, 255, ${star.alpha})`;
            ctx.fill();
            
            star.y -= star.speed;
            
            if (star.y < 0) {
                star.y = height;
                star.x = Math.random() * width;
            }
        });
        
        requestAnimationFrame(animateStars);
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateStars();

    /* =========================================
       4. MENÚ MÓVIL
       ========================================= */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            if (navList.style.display === 'flex') {
                navList.style.display = 'none';
                mobileMenuBtn.innerHTML = '<span>☰</span>';
            } else {
                navList.style.display = 'flex';
                navList.style.flexDirection = 'column';
                navList.style.position = 'absolute';
                navList.style.top = '70px';
                navList.style.left = '5%';
                navList.style.width = '90%';
                navList.style.background = 'var(--glass-bg)';
                navList.style.backdropFilter = 'blur(16px)';
                navList.style.padding = '2rem';
                navList.style.borderRadius = '20px';
                navList.style.border = '1px solid var(--glass-border)';
                mobileMenuBtn.innerHTML = '<span>✕</span>';
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992 && navList) {
                navList.style.display = 'none';
                if(mobileMenuBtn) mobileMenuBtn.innerHTML = '<span>☰</span>';
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 992 && navList) {
            navList.style.display = 'flex';
            navList.style.position = 'static';
            navList.style.flexDirection = 'row';
            navList.style.background = 'transparent';
            navList.style.border = 'none';
            navList.style.padding = '0';
        } else if (navList && mobileMenuBtn) {
            navList.style.display = 'none';
            mobileMenuBtn.innerHTML = '<span>☰</span>';
        }
    });

    /* =========================================
       5. FORMULARIO DE CONTACTO
       ========================================= */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            const nombre = document.getElementById('nombre').value;
            alert(`[SISTEMA]: Datos recibidos. Identidad verificada: ${nombre}. \n\nNos pondremos en contacto a la brevedad para coordinar la misión.`);
            contactForm.reset(); 
        });
    }
});