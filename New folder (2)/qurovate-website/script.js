const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiryForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Hello QUROVATE, I would like to discuss a website project.",
    "",
    `Name: ${data.get("name")}`,
    `Business: ${data.get("business") || "Not provided"}`,
    `Email: ${data.get("email")}`,
    `Project type: ${data.get("project")}`,
    `Details: ${data.get("details")}`
  ].join("\\n");
  const whatsappUrl = `https://wa.me/917760550362?text=${encodeURIComponent(message)}`;
  status.textContent = "Opening WhatsApp with your enquiry. Please press Send in WhatsApp to submit it.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
