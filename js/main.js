// Estado de la aplicación
let currentPage = 0;
const totalPages = 5; // 0: portada, 1-3: contenido, 4: final

// Nombres de las páginas para el indicador
const pageNames = [
    'Portada',
    'Mi Familia',
    'Mis Amigos',
    'Agradecimiento Especial',
    'Despedida'
];

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
    createFloatingHearts();
});

// Función para ir a la siguiente página
function nextPage() {
    if (currentPage < totalPages - 1) {
        const currentPageElement = document.querySelector(`.page[data-page="${currentPage}"]`);
        currentPageElement.classList.add('exit-left');
        currentPageElement.classList.remove('active');
        
        setTimeout(() => {
            currentPageElement.classList.remove('exit-left');
            currentPage++;
            const nextPageElement = document.querySelector(`.page[data-page="${currentPage}"]`);
            nextPageElement.classList.add('active');
            updateNavigation();
            animatePageContent();
        }, 400);
    }
}

// Función para ir a la página anterior
function prevPage() {
    if (currentPage > 0) {
        const currentPageElement = document.querySelector(`.page[data-page="${currentPage}"]`);
        currentPageElement.classList.add('exit-right');
        currentPageElement.classList.remove('active');
        
        setTimeout(() => {
            currentPageElement.classList.remove('exit-right');
            currentPage--;
            const prevPageElement = document.querySelector(`.page[data-page="${currentPage}"]`);
            prevPageElement.classList.add('active');
            updateNavigation();
            animatePageContent();
        }, 400);
    }
}

// Función para reiniciar el libro
function restartBook() {
    const currentPageElement = document.querySelector(`.page[data-page="${currentPage}"]`);
    currentPageElement.classList.add('exit-left');
    currentPageElement.classList.remove('active');
    
    setTimeout(() => {
        currentPageElement.classList.remove('exit-left');
        currentPage = 0;
        const firstPageElement = document.querySelector(`.page[data-page="0"]`);
        firstPageElement.classList.add('active');
        updateNavigation();
    }, 400);
}

// Actualizar controles de navegación
function updateNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageIndicator = document.getElementById('pageIndicator');
    
    // Actualizar botones
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;
    
    // Actualizar indicador
    pageIndicator.textContent = pageNames[currentPage];
    
    // Ocultar navegación en la portada
    const navigation = document.querySelector('.navigation');
    if (currentPage === 0) {
        navigation.style.opacity = '0';
        navigation.style.pointerEvents = 'none';
    } else {
        navigation.style.opacity = '1';
        navigation.style.pointerEvents = 'auto';
    }
}

// Animar contenido de la página al entrar
function animatePageContent() {
    const activePage = document.querySelector('.page.active');
    const elements = activePage.querySelectorAll('.page-header, .page-text, .friend-name, .special-name');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Crear corazones flotantes adicionales
function createFloatingHearts() {
    const container = document.querySelector('.floating-particles');
    const colors = ['#B4C7E7', '#D4B5E8', '#A5C9E8', '#C8B6E2'];
    
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% de probabilidad
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-20px';
            
            const color = colors[Math.floor(Math.random() * colors.length)];
            heart.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M10 18 Q6 14, 3 11 Q0 8, 3 5 Q6 2, 10 5 Q14 2, 17 5 Q20 8, 17 11 Q14 14, 10 18" 
                          fill="${color}" opacity="0.6"/>
                </svg>
            `;
            
            container.appendChild(heart);
            
            // Animar el corazón
            const duration = 8 + Math.random() * 4; // 8-12 segundos
            const drift = (Math.random() - 0.5) * 100; // Deriva horizontal
            
            heart.animate([
                { transform: 'translateY(0) translateX(0) scale(0)', opacity: 0 },
                { transform: `translateY(-100px) translateX(${drift * 0.3}px) scale(1)`, opacity: 0.8, offset: 0.1 },
                { transform: `translateY(-50vh) translateX(${drift * 0.6}px) scale(1)`, opacity: 0.8, offset: 0.5 },
                { transform: `translateY(-100vh) translateX(${drift}px) scale(0)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'ease-in-out'
            });
            
            // Eliminar el corazón después de la animación
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        }
    }, 3000); // Cada 3 segundos intenta crear un corazón
}

// Soporte para navegación con teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextPage();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevPage();
    } else if (e.key === 'Home') {
        restartBook();
    }
});

// Soporte para gestos táctiles (swipe)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left -> next page
            nextPage();
        } else {
            // Swipe right -> previous page
            prevPage();
        }
    }
}

// Agregar efectos de hover a las decoraciones SVG
document.addEventListener('DOMContentLoaded', () => {
    const svgElements = document.querySelectorAll('.page-decoration, .decoration-top, .decoration-bottom');
    
    svgElements.forEach(svg => {
        svg.addEventListener('mouseenter', () => {
            svg.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
            svg.style.transform = 'scale(1.1) rotate(5deg)';
            svg.style.opacity = '0.8';
        });
        
        svg.addEventListener('mouseleave', () => {
            svg.style.transform = 'scale(1) rotate(0deg)';
            svg.style.opacity = '0.4';
        });
    });
});

// Efecto de partículas al hacer clic
document.addEventListener('click', (e) => {
    // Solo en elementos interactivos
    if (e.target.closest('.friend-name, .special-name, .btn-start, .btn-restart, .nav-btn')) {
        createClickEffect(e.clientX, e.clientY);
    }
});

function createClickEffect(x, y) {
    const colors = ['#B4C7E7', '#D4B5E8', '#A5C9E8', '#C8B6E2'];
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${vx}px, ${vy}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        });
        
        setTimeout(() => particle.remove(), 800);
    }
}

// Mensaje de consola creativo
console.log('%c✨ Gracias por Todo ✨', 'font-size: 24px; color: #D4B5E8; font-weight: bold;');
console.log('%cINEM XI-11 - 2025', 'font-size: 16px; color: #B4C7E7;');
console.log('%cUna página hecha con amor y gratitud 💙💜', 'font-size: 14px; color: #718096; font-style: italic;');