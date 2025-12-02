// --- NAVEGACIÓN ENTRE SECCIONES ---
function irA(seccion) {
    const destino = document.getElementById(seccion);
    if (destino) {
        destino.scrollIntoView({ behavior: "smooth" });
    }
}



// --- FORMULARIO DE CONTACTO ---
document.addEventListener("DOMContentLoaded", () => {
    const formContacto = document.getElementById("form-contacto");

    if (formContacto) {
        formContacto.addEventListener("submit", function (e) {
            e.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();

            if (!nombre || !correo || !mensaje) {
                alert("Por favor completa todos los campos.");
                return;
            }

            alert("Tu mensaje se envió correctamente. Gracias por contactarnos.");
            formContacto.reset();
        });
    }
});


// --- LOGIN BÁSICO (SIN BASE DE DATOS) ---
document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("form-login");

    if (formLogin) {
        formLogin.addEventListener("submit", function (e) {
            e.preventDefault();

            const usuario = document.getElementById("usuario").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!usuario || !password) {
                alert("Ingresa tu usuario y contraseña.");
                return;
            }

            // Login de demostración
            if (usuario === "admin" && password === "1234") {
                alert("Inicio de sesión exitoso.");
                window.location.href = "dashboard.html";  
            } else {
                alert("Usuario o contraseña incorrectos.");
            }
        });
    }
});


// --- BOTONES DE NAVEGACIÓN ---
function abrirLogin() {
    window.location.href = "login.html";
}

function abrirInicio() {
    window.location.href = "index.html";
}

function abrirContacto() {
    window.location.href = "#contacto"; 
}

// --- MENÚ RESPONSIVO 
function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("activo");
}
