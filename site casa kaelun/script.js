// script.js - Casa Kaelun 🌿
// Mantém o formulário e adiciona o menu mobile e rolagem suave

document.addEventListener("DOMContentLoaded", function () {
  console.log("Site Casa Kaelun ativo ✅");

  /* ======== MENU MOBILE ======== */
  const menu = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (menu && navLinks) {
    menu.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menu.classList.toggle("open");
    });
  }

  /* ======== ROLAGEM SUAVE ======== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 70, // ajusta por causa do menu fixo
          behavior: "smooth"
        });
        navLinks.classList.remove("active"); // fecha o menu no mobile
        menu.classList.remove("open");
      }
    });
  });

  /* ======== FORMULÁRIO ======== */
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  const clearBtn = document.getElementById("clearBtn");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        feedback.textContent = "Preencha nome, e-mail e uma mensagem.";
        feedback.style.color = "#c23b3b";
        return;
      }

      feedback.style.color = "";
      feedback.textContent = "Enviando...";
      setTimeout(() => {
        feedback.textContent = "Mensagem enviada com sucesso! Entraremos em contato em breve.";
        feedback.style.color = "#2f6b40";
        form.reset();
      }, 900);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      form.reset();
      feedback.textContent = "";
    });
  }

  /* ======== MÁSCARA TELEFONE ======== */
  const phone = document.getElementById("phone");
  if (phone) {
    phone.addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "");
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 10) {
        v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      } else if (v.length > 5) {
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
      }
      e.target.value = v;
    });
  }
});
