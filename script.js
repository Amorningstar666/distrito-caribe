// ============================================
// CASA BOUTIQUE DISTRITO CARIBE
// Villanueva, La Guajira
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // ====================
    // 1. INTERCAMBIADOR DE IDIOMA
    // ====================
    const languageButtons = document.querySelectorAll('.lang-btn');
    const currentLang = localStorage.getItem('language') || 'es';
    
    // Establecer idioma inicial
    setLanguage(currentLang);
    
    // Activar botón del idioma actual
    languageButtons.forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            setLanguage(lang);
            
            // Actualizar botones activos
            languageButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Guardar preferencia
            localStorage.setItem('language', lang);
        });
    });
    
    function setLanguage(lang) {
        // Cambiar atributo lang del HTML
        document.documentElement.lang = lang;
        
        // Actualizar todos los elementos con data attributes
        document.querySelectorAll('[data-es]').forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = text;
                } else {
                    element.textContent = text;
                }
            }
        });
        
        // Actualizar mapa según el idioma
        updateMapLanguage(lang);
    }
    
    // ====================
    // 2. MENÚ MÓVIL
    // ====================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // ====================
    // 3. MAPA INTERACTIVO
    // ====================
    function initMap() {
        // Coordenadas aproximadas de Villanueva, La Guajira
        const villanuevaCoords = [10.6050, -72.9800];
        
        // Crear mapa
        const map = L.map('mapa-villanueva').setView(villanuevaCoords, 14);
        
        // Añadir capa de OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 18
        }).addTo(map);
        
        // Iconos personalizados
        const hotelIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/2206/2206591.png',
            iconSize: [40, 40],
            iconAnchor: [20, 40],
            popupAnchor: [0, -40]
        });
        
        const musicIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/3659/3659784.png',
            iconSize: [35, 35],
            iconAnchor: [17, 35],
            popupAnchor: [0, -35]
        });
        
        const craftIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/3082/3082015.png',
            iconSize: [35, 35],
            iconAnchor: [17, 35],
            popupAnchor: [0, -35]
        });
        
        const riverIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/3079/3079542.png',
            iconSize: [35, 35],
            iconAnchor: [17, 35],
            popupAnchor: [0, -35]
        });
        
        const foodIcon = L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png',
            iconSize: [35, 35],
            iconAnchor: [17, 35],
            popupAnchor: [0, -35]
        });
        
        // Marcadores con información
        const markers = {
            es: [
                {
                    coords: [10.6050, -72.9800],
                    icon: hotelIcon,
                    title: "Casa Boutique Distrito Caribe",
                    desc: "Tu refugio en Villanueva. Hospedaje boutique con piscina y jardines tropicales."
                },
                {
                    coords: [10.6080, -72.9750],
                    icon: musicIcon,
                    title: "Festival de la Leyenda Vallenata",
                    desc: "El festival más importante de música vallenata en Colombia. Se celebra anualmente en abril."
                },
                {
                    coords: [10.6020, -72.9850],
                    icon: craftIcon,
                    title: "Talleres de Artesanía en Yotojoro",
                    desc: "Aprende el arte tradicional de la cestería con fibras de palma. Productos locales únicos."
                },
                {
                    coords: [10.5900, -72.9700],
                    icon: riverIcon,
                    title: "Río Ranchería",
                    desc: "Importante río de La Guajira. Ideal para paseos y conexión con la naturaleza."
                },
                {
                    coords: [10.6100, -72.9820],
                    icon: foodIcon,
                    title: "Gastronomía Local",
                    desc: "Prueba platos típicos como friche, arroz de lisa, y cabro en salsa."
                }
            ],
            en: [
                {
                    coords: [10.6050, -72.9800],
                    icon: hotelIcon,
                    title: "Caribbean District Boutique House",
                    desc: "Your refuge in Villanueva. Boutique accommodation with pool and tropical gardens."
                },
                {
                    coords: [10.6080, -72.9750],
                    icon: musicIcon,
                    title: "Vallenato Legend Festival",
                    desc: "The most important vallenato music festival in Colombia. Held annually in April."
                },
                {
                    coords: [10.6020, -72.9850],
                    icon: craftIcon,
                    title: "Yotojoro Craft Workshops",
                    desc: "Learn the traditional art of palm fiber basketry. Unique local products."
                },
                {
                    coords: [10.5900, -72.9700],
                    icon: riverIcon,
                    title: "Ranchería River",
                    desc: "Important river of La Guajira. Ideal for walks and connecting with nature."
                },
                {
                    coords: [10.6100, -72.9820],
                    icon: foodIcon,
                    title: "Local Gastronomy",
                    desc: "Try typical dishes like friche, lisa rice, and goat in sauce."
                }
            ]
        };
        
        // Variable para almacenar los marcadores actuales
        let currentMarkers = [];
        
        // Función para actualizar marcadores según idioma
        window.updateMapLanguage = function(lang) {
            // Eliminar marcadores anteriores
            currentMarkers.forEach(marker => map.removeLayer(marker));
            currentMarkers = [];
            
            // Añadir nuevos marcadores en el idioma seleccionado
            markers[lang].forEach(point => {
                const marker = L.marker(point.coords, { icon: point.icon })
                    .addTo(map)
                    .bindPopup(`
                        <div style="font-family: 'Poppins', sans-serif;">
                            <h3 style="margin: 0 0 5px; color: #264653;">${point.title}</h3>
                            <p style="margin: 0; font-size: 0.9rem;">${point.desc}</p>
                        </div>
                    `);
                currentMarkers.push(marker);
            });
        };
        
        // Inicializar mapa con idioma actual
        updateMapLanguage(currentLang);
        
        // Ajustar mapa al tamaño del contenedor
        setTimeout(() => map.invalidateSize(), 100);
    }
    
    // Inicializar mapa cuando el DOM esté listo
    if (document.getElementById('mapa-villanueva')) {
        initMap();
    }
    
    // ====================
    // 4. SCROLL SUAVE Y HEADER
    // ====================
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            header.style.padding = '15px 0';
        }
    });
    
    // ====================
    // 5. GALERÍA SIMPLE
    // ====================
    // Esta función se puede expandir para una galería más compleja
    function initGallery() {
        // Código para galería de imágenes
        console.log('Galería lista para implementar');
    }
    
    // ====================
    // 6. FORMULARIO DE CONTACTO
    // ====================
    // Para cuando implementes un formulario real
    function handleContactForm() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('En una implementación real, esto enviaría los datos al servidor.');
            });
        });
    }
    
    // ====================
    // 7. ANIMACIONES AL SCROLL
    // ====================
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);
        
        // Observar elementos que quieras animar
        document.querySelectorAll('.habitacion-card, .opcion-reserva').forEach(el => {
            observer.observe(el);
        });
    }
    
    // ====================
    // 8. INICIALIZAR TODO
    // ====================
    initGallery();
    handleContactForm();
    initScrollAnimations();
    
    // ====================
    // 9. MENSAJE DE BIENVENIDA EN CONSOLA
    // ====================
    console.log(`
    🌴 ¡Bienvenido a Casa Boutique Distrito Caribe! 🌴
    
    Página web desarrollada para:
    📍 Villanueva, La Guajira, Colombia
    🏠 Experiencia boutique caribeña
    
    Estado: Sitio cargado correctamente
    Idioma actual: ${currentLang === 'es' ? 'Español' : 'English'}
    
    ¡Disfruta la experiencia!
    `);
});

// ====================
// FUNCIONES ADICIONALES
// ====================

// Función para cambiar tema (oscuro/claro) - opcional
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const theme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
}

// Cargar tema guardado
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
}

// Función para compartir en redes sociales
function shareOnSocial(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    let shareUrl;
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${title}%20${url}`;
            break;
        default:
            return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// Detectar dispositivo para optimizaciones
function detectDevice() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
        document.body.classList.add('mobile-device');
    } else {
        document.body.classList.add('desktop-device');
    }
}

// Ejecutar detección de dispositivo
detectDevice();