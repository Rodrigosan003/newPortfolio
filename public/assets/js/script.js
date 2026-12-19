let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bi-x");
  navbar.classList.toggle("active");
};

let sections = document.querySelectorAll(".section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });
  let header = document.querySelector("header");

  header.classList.toggle("sticky", window.scrollY > 100);

  menuIcon.classList.remove("bi-x");
  navbar.classList.remove("active");
};

ScrollReveal({
  // reset: true,
  distance: "80px",
  duration: 2000,
  delay: 200,
});

ScrollReveal().reveal(".home-content, .heading", { origin: "top" });
ScrollReveal().reveal(
  ".home-img, .services-container, .portfolio-box, .contact form",
  { origin: "bottom" },
);

ScrollReveal().reveal(".home-content h1, .about-img", { origin: "left" });

ScrollReveal().reveal(".home-content p, .about-content", { origin: "right" });

const typed = new Typed(".multiple-text", {
  strings: ["Desenvolvedor Front-End."],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// ==========================================
// ENVIO DO FORMULÁRIO DE CONTATO
// ==========================================
const contactForm = document.getElementById("contact-form");
const formLoadedAtInput = document.getElementById("formLoadedAt");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

if (formLoadedAtInput) {
  formLoadedAtInput.value = Date.now();
}

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.value = "Enviando...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const payload = {
      name: contactForm.name.value,
      email: contactForm.email.value,
      phone: contactForm.phone.value,
      subject: contactForm.subject.value,
      message: contactForm.message.value,
      website_honey: contactForm.website_honey.value,
      formLoadedAt: formLoadedAtInput.value,
    };

    try {
      // CONFIGURAÇÃO NECESSÁRIA:
      // Se rodar tudo pelo Node (acessando http://localhost:3000), mantenha '/api/contact'.
      // Se abrir o HTML pelo Live Server (porta 5500), altere para 'http://localhost:3000/api/contact'
      // e configure FRONTEND_URL=http://127.0.0.1:5500 no arquivo .env..
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      formStatus.textContent = data.message;
      formStatus.classList.add(data.success ? "success" : "error");

      if (data.success) {
        contactForm.reset();
        formLoadedAtInput.value = Date.now();
      }
    } catch (error) {
      formStatus.textContent =
        "Erro ao conectar com o servidor. Tente novamente mais tarde.";
      formStatus.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.value = "Enviar Mensagem";
    }
  });
}