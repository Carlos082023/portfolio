// Función para el efecto de máquina de escribir
function initTypewriter() {
  const app = document.getElementById("typewriter");
  if (app) {
    new Typewriter(app, {
      loop: true,
      delay: 100,
      cursor: "",
      deleteSpeed: 50,
    })
      .typeString("CARLOS VLADISLAVIC")
      .pauseFor(2000)
      .deleteAll()
      .typeString("SOFTWARE DEVELOPER")
      .pauseFor(2000)
      .start();
  }
}

// Menú de navegación responsive
function initNavigation() {
  const menuIcon = document.getElementById("menu-icon");
  const navList = document.getElementById("nav-list");
  const navLinks = document.querySelectorAll(".nav-link");

  menuIcon.addEventListener("click", () => {
    navList.classList.toggle("active");
    menuIcon.classList.toggle("bx-x");
  });

  // Cerrar menú al hacer clic en un enlace
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("active");
      menuIcon.classList.remove("bx-x");
    });
  });
}

// ScrollReveal para animaciones al hacer scroll
function initScrollReveal() {
  const sr = ScrollReveal({
    distance: "64px",
    duration: 1500,
    delay: 200,
    reset: false,
  });

  sr.reveal(".hero-text", { origin: "left", delay: 300 });
  sr.reveal(".hero-img", { origin: "right", delay: 500 });
  sr.reveal(".about-content", { origin: "bottom", delay: 300 });
  sr.reveal(".skill-category", { origin: "bottom", interval: 200 });
  sr.reveal(".portfolio-item", { origin: "bottom", interval: 200 });
  sr.reveal(".contact-container", { origin: "bottom", delay: 300 });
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
  const backToTop = document.createElement("div");
  backToTop.classList.add("back-to-top");
  backToTop.innerHTML = '<i class="ri-arrow-up-line"></i>';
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

// Función para obtener y mostrar el clima
function initWeatherWidget() {
  const temperature = document.querySelector(".tem");
  const summary = document.querySelector(".summary");
  const loc = document.querySelector(".location");
  const API_KEY = "550f7276f1afa4b5d83e52bc4fcd3f91";

  if (!navigator.geolocation) {
    console.error("Geolocalización no es soportada por este navegador.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude: lat, longitude: lon } = position.coords;
      await fetchWeatherData(lat, lon);
    },
    (error) => {
      console.error("Error obteniendo ubicación:", error);
      // Valores por defecto en caso de error
      temperature.textContent = "24°C";
      summary.textContent = "Sunny";
      loc.textContent = "Buenos Aires, AR";
    }
  );

  async function fetchWeatherData(lat, lon) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=en`
      );

      if (!response.ok) throw new Error("Error al obtener datos del clima");

      const data = await response.json();
      updateWeatherUI(data);
    } catch (error) {
      console.error(error.message);
    }
  }

  function updateWeatherUI(data) {
    const { temp } = data.main;
    const { description } = data.weather[0];
    const {
      name,
      sys: { country },
    } = data;

    temperature.textContent = `${Math.round(temp)}°C`;
    summary.textContent = capitalizeFirstLetter(description);
    loc.textContent = `${name}, ${country}`;
  }

  function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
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
    emailjs.sendForm("service_q4nzs6h", "template_xt8yxkb", contactForm)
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
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "No se pudo enviar el mensaje. Intenta más tarde.",
          confirmButtonColor: "#d33",
        });
        console.error("EmailJS error:", error);
      });
  });
}

// Inicializar todas las funciones cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  initTypewriter();
  initNavigation();
  initScrollReveal();
  initSmoothScroll();
  initHeaderScroll();
  initWeatherWidget();
  initContactForm();
});
