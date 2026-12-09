document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    let indexActual = 0;
    let intervaloCarrusel;

    function actualizarCarrusel() {
        const total = slides.length;
        if (total === 0) return;

        const indexPrev = (indexActual - 1 + total) % total;
        const indexNext = (indexActual + 1) % total;

        slides.forEach((slide, index) => {
            slide.classList.remove('activa', 'prev', 'next');
            if (index === indexActual) {
                slide.classList.add('activa');
            } else if (index === indexPrev) {
                slide.classList.add('prev');
            } else if (index === indexNext) {
                slide.classList.add('next');
            }
        });
    }

    function siguienteSlide() {
        if (slides.length === 0) return;
        indexActual = (indexActual + 1) % slides.length;
        actualizarCarrusel();
    }

    function anteriorSlide() {
        if (slides.length === 0) return;
        indexActual = (indexActual - 1 + slides.length) % slides.length;
        actualizarCarrusel();
    }

    function reiniciarIntervalo() {
        clearInterval(intervaloCarrusel);
        intervaloCarrusel = setInterval(siguienteSlide, 4000);
    }

    if (slides.length > 0) {
        actualizarCarrusel();
        intervaloCarrusel = setInterval(siguienteSlide, 4000);
    }

    if (btnNext) {
        btnNext.addEventListener('click', () => {
            siguienteSlide();
            reiniciarIntervalo();
        });
    }

    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            anteriorSlide();
            reiniciarIntervalo();
        });
    }

    slides.forEach((slide) => {
        slide.addEventListener('click', () => {
            if (slide.classList.contains('prev')) {
                anteriorSlide();
                reiniciarIntervalo();
            } else if (slide.classList.contains('next')) {
                siguienteSlide();
                reiniciarIntervalo();
            }
        });
    });

    const pestanas = document.querySelectorAll('.tab-categoria');
    const tarjetas = document.querySelectorAll('.grilla-personajes .tarjeta');
    const enlacesMenu = document.querySelectorAll('[data-ir-filtro]');

    function activarCategoria(categoria) {
        pestanas.forEach((btn) => {
            btn.classList.toggle('activa', btn.dataset.filtro === categoria);
        });

        tarjetas.forEach((tarjeta) => {
            tarjeta.classList.remove('animar-entrada');
            if (categoria === 'todos' || tarjeta.dataset.categoria === categoria) {
                tarjeta.classList.remove('oculta');
                void tarjeta.offsetWidth;
                tarjeta.classList.add('animar-entrada');
            } else {
                tarjeta.classList.add('oculta');
            }
        });
    }

    pestanas.forEach((boton) => {
        boton.addEventListener('click', () => {
            activarCategoria(boton.dataset.filtro);
        });
    });

    enlacesMenu.forEach((enlace) => {
        enlace.addEventListener('click', () => {
            activarCategoria(enlace.dataset.irFiltro);
        });
    });
});