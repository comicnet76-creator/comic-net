document.addEventListener('DOMContentLoaded', () => {
    const tabLogin = document.getElementById('tab-login');
    const tabRegistro = document.getElementById('tab-registro');
    const panelLogin = document.getElementById('panel-login');
    const panelRegistro = document.getElementById('panel-registro');
    const irARegistro = document.getElementById('irARegistro');
    const irALogin = document.getElementById('irALogin');

    const contenedorAcceso = document.getElementById('contenedorAcceso');
    const panelPerfilActivo = document.getElementById('panelPerfilActivo');
    const formLogin = document.getElementById('formLogin');
    const formRegistro = document.getElementById('formRegistro');
    const btnCerrarSesion = document.getElementById('btnCerrarSesion');

    function cambiarModoCuenta(modo) {
        if (!tabLogin || !tabRegistro || !panelLogin || !panelRegistro) return;

        if (modo === 'registro') {
            tabLogin.classList.remove('active');
            tabLogin.setAttribute('aria-selected', 'false');
            tabRegistro.classList.add('active');
            tabRegistro.setAttribute('aria-selected', 'true');

            panelLogin.classList.remove('show', 'active');
            panelRegistro.classList.add('show', 'active');
        } else {
            tabRegistro.classList.remove('active');
            tabRegistro.setAttribute('aria-selected', 'false');
            tabLogin.classList.add('active');
            tabLogin.setAttribute('aria-selected', 'true');

            panelRegistro.classList.remove('show', 'active');
            panelLogin.classList.add('show', 'active');
        }
    }

    if (tabLogin) {
        tabLogin.addEventListener('click', () => cambiarModoCuenta('login'));
    }

    if (tabRegistro) {
        tabRegistro.addEventListener('click', () => cambiarModoCuenta('registro'));
    }

    if (irARegistro) {
        irARegistro.addEventListener('click', (e) => {
            e.preventDefault();
            cambiarModoCuenta('registro');
        });
    }

    if (irALogin) {
        irALogin.addEventListener('click', (e) => {
            e.preventDefault();
            cambiarModoCuenta('login');
        });
    }

    document.querySelectorAll('[data-toggle-pass]').forEach((boton) => {
        boton.addEventListener('click', () => {
            const input = document.getElementById(boton.dataset.togglePass);
            const icono = boton.querySelector('i');
            if (!input || !icono) return;

            if (input.type === 'password') {
                input.type = 'text';
                icono.classList.replace('bi-eye-fill', 'bi-eye-slash-fill');
            } else {
                input.type = 'password';
                icono.classList.replace('bi-eye-slash-fill', 'bi-eye-fill');
            }
        });
    });

    function activarPerfil(alias, correo, faccion, personaje) {
        document.getElementById('nombrePerfilMostrar').textContent = alias;
        document.getElementById('correoPerfilMostrar').textContent = correo;
        document.getElementById('badgeFaccionPerfil').textContent = faccion;
        document.getElementById('personajePerfilMostrar').textContent = 'Favorito: ' + personaje;

        contenedorAcceso.classList.add('d-none');
        panelPerfilActivo.classList.remove('d-none');
    }

    const sesionGuardada = JSON.parse(localStorage.getItem('comicnet_sesion') || 'null');
    if (sesionGuardada) {
        activarPerfil(
            sesionGuardada.alias,
            sesionGuardada.correo,
            sesionGuardada.faccion,
            sesionGuardada.personaje
        );
    }

    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            const correo = document.getElementById('loginCorreo').value.trim();
            const cuentaRegistrada = JSON.parse(localStorage.getItem('comicnet_cuenta') || 'null');

            let alias = correo.split('@')[0];
            let faccion = 'Lector Verificado';
            let personaje = 'Moon Knight';

            if (cuentaRegistrada && cuentaRegistrada.correo.toLowerCase() === correo.toLowerCase()) {
                alias = cuentaRegistrada.alias;
                faccion = cuentaRegistrada.faccion;
                personaje = cuentaRegistrada.personaje;
            }

            const datosPerfil = { alias, correo, faccion, personaje };
            if (document.getElementById('recordarSesion').checked) {
                localStorage.setItem('comicnet_sesion', JSON.stringify(datosPerfil));
            }

            activarPerfil(alias, correo, faccion, personaje);
        });
    }

    if (formRegistro) {
        formRegistro.addEventListener('submit', (e) => {
            e.preventDefault();
            const alias = document.getElementById('regAlias').value.trim();
            const correo = document.getElementById('regCorreo').value.trim();
            const faccion = document.getElementById('regFaccion').value;
            const personaje = document.getElementById('regPersonaje').value;

            const datosCuenta = { alias, correo, faccion, personaje };
            localStorage.setItem('comicnet_cuenta', JSON.stringify(datosCuenta));
            localStorage.setItem('comicnet_sesion', JSON.stringify(datosCuenta));

            activarPerfil(alias, correo, faccion, personaje);
        });
    }

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener('click', () => {
            localStorage.removeItem('comicnet_sesion');
            panelPerfilActivo.classList.add('d-none');
            contenedorAcceso.classList.remove('d-none');
            cambiarModoCuenta('login');
        });
    }
});