(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") navLinks.classList.remove("open");
    });
  }

  function handleSubmit(form, successMessage) {
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      const button = form.querySelector("button[type=submit]");
      if (button) {
        button.disabled = true;
        button.textContent = "Sending...";
      }
      setTimeout(() => {
        form.reset();
        if (button) {
          button.disabled = false;
          button.textContent = form.id === "quickQuote" ? "Request Callback" : "Send Message";
        }
        if (status) {
          status.textContent = successMessage;
        } else {
          alert(successMessage);
        }
      }, 700);
    });
  }

  handleSubmit(
    document.getElementById("quickQuote"),
    "Thanks! A technician will call you within 1 business hour."
  );
  handleSubmit(
    document.getElementById("contactForm"),
    "Message received. We'll reply within 24 hours."
  );
})();
