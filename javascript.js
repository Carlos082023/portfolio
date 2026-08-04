function initNavigation() {
  const menuButton = document.getElementById("menu-button");
  const navList = document.getElementById("nav-list");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!menuButton || !navList) {
    return;
  }

  function openMenu() {
    navList.classList.add("active");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Cerrar menú");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    navList.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("menu-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navList.classList.contains("active");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
      closeMenu();
    }
  });
}

// Animaciones suaves al hacer scroll
function initScrollReveal() {
  if (typeof ScrollReveal === "undefined") return;

  const sr = ScrollReveal({
    distance: "42px",
    duration: 900,
    delay: 100,
    reset: false,
    viewFactor: 0.12,
  });

  sr.reveal(".hero-text", { origin: "left" });
  sr.reveal(".hero-visual", { origin: "right", delay: 180 });
  sr.reveal(".section-header", { origin: "bottom" });
  sr.reveal(".about-description", { origin: "left" });
  sr.reveal(".about-card", { origin: "bottom", interval: 100 });
  sr.reveal(".skills-panel", { origin: "bottom", interval: 100 });
  sr.reveal(".featured-project", { origin: "bottom", interval: 130 });
  sr.reveal(".other-project-card", { origin: "bottom", interval: 100 });
  sr.reveal(".contact-container", { origin: "bottom" });
}

// Navegación suave al hacer clic en los enlaces
function initSmoothScroll() {
  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);

      if (target) {
        const headerHeight = document.querySelector("header").offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Cambiar estilo del header al hacer scroll
function initHeaderScroll() {
  const header = document.querySelector("header");
  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.classList.add("back-to-top");
  backToTop.setAttribute("aria-label", "Volver al inicio");
  backToTop.innerHTML = '<i class="ri-arrow-up-line" aria-hidden="true"></i>';
  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
      backToTop.classList.add("active");
    } else {
      header.classList.remove("scrolled");
      backToTop.classList.remove("active");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

(function () {
  emailjs.init("sKGdD6UVIT--U0rqI");
})();

// Función para manejar el formulario de contacto
function initContactForm() {
  const contactForm = document.getElementById("contact-form");

  if (!contactForm) return;

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const userEmail = this.querySelector("input[name='user_email']").value;
    const userName = this.querySelector("input[name='user_name']").value;
    const message = this.querySelector("textarea[name='message']").value;

    // Validar campos obligatorios
    if (!userName || !userEmail || !message) {
      Swal.fire({
        icon: "error",
        title: "Campos incompletos",
        text: "Por favor completa todos los campos.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    // Validar email
    if (!isValidEmail(userEmail)) {
      Swal.fire({
        icon: "error",
        title: "Email inválido",
        text: "Por favor ingresa un correo válido.",
        confirmButtonColor: "#d33",
      });
      return;
    }

    Swal.fire({
      title: "Enviando...",
      text: "Por favor espera unos segundos.",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    // Enviar email usando EmailJS
    emailjs
      .sendForm("service_q4nzs6h", "template_xt8yxkb", contactForm)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "¡Mensaje enviado!",
          text: "Gracias por contactarme, te responderé pronto.",
          confirmButtonColor: "#3085d6",
        });
        contactForm.reset();
      })
      .catch((error) => {
        console.log("===== EMAILJS ERROR =====");
        console.log(error);
        console.log("status:", error?.status);
        console.log("text:", error?.text);
        console.log("message:", error?.message);

        Swal.fire({
          icon: "error",
          title: "Error",
          text: error?.text || error?.message || "Error desconocido",
        });
      });
  });
}

// Inicializar todas las funciones cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollReveal();
  initSmoothScroll();
  initHeaderScroll();
  initContactForm();
});
