// Inicializar Carrossel de Clientes
const clientsSwiper = new Swiper('.clientsSwiper', {
    slidesPerView: 2,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {
        640: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 5 },
    }
});

// Inicializar Slider de Serviços
const servicesSwiper = new Swiper('.servicesSwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    }
});

// Efeito de Navbar Transparente para Sólida
const navbar = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        // Se rolou mais de 50px, adiciona a classe 'scrolled' (Fundo Branco)
        navbar.classList.add('scrolled');
    } else {
        // Se voltou ao topo, remove a classe (Fundo Transparente)
        navbar.classList.remove('scrolled');
    }
});