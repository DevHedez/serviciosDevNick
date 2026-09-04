// ==========================================================
// DevNick — main.js
// ==========================================================

const WHATSAPP_NUMBER = "527224325525"; // Alejandro Hernández

document.addEventListener("DOMContentLoaded", () => {
  setFooterYear();
  setupMobileNav();
  setupContactForm();
});

/* ---------- Año dinámico en el footer ---------- */
function setFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ---------- Menú móvil ---------- */
function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cerrar el menú al elegir una opción (útil en móvil)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Formulario de contacto -> WhatsApp ---------- */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = form.nombre.value.trim();
    const telefono = form.telefono.value.trim();
    const correo = form.correo.value.trim();
    const servicio = form.servicio.value;
    const mensaje = form.mensaje.value.trim();

    if (!nombre || !telefono) {
      alert("Por favor completa tu nombre y teléfono para poder contactarte.");
      return;
    }

    const lineas = [
      `Hola, soy ${nombre}.`,
      servicio ? `Me interesa: ${servicio}.` : null,
      correo ? `Mi correo: ${correo}.` : null,
      `Mi teléfono: ${telefono}.`,
      mensaje ? `Mensaje: ${mensaje}` : null,
    ].filter(Boolean);

    const texto = encodeURIComponent(lineas.join("\n"));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;

    window.open(url, "_blank", "noopener");
    form.reset();
  });
}