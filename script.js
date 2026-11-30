const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const serviceSelect = contactForm.elements.namedItem("service");
  const requestedService = new URLSearchParams(window.location.search).get("service");
  const matchingOption = Array.from(serviceSelect.options).find(
    (option) => option.value === requestedService || option.textContent === requestedService,
  );

  if (matchingOption) serviceSelect.value = matchingOption.value;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const fields = new FormData(form);
    const subject = `Project inquiry${fields.get("service") ? ` — ${fields.get("service")}` : ""}`;
    const body = [
      `Name: ${fields.get("name")}`,
      `Email: ${fields.get("email")}`,
      `Phone: ${fields.get("phone") || "Not provided"}`,
      `Service required: ${fields.get("service") || "Not specified"}`,
      "",
      "Project details:",
      fields.get("message"),
    ].join("\n");
    const mailto = `mailto:service@213southern.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    document.querySelector("#form-status").textContent =
      "Your email app should open with your inquiry addressed to service@213southern.com. If it doesn’t, email us directly.";
    window.location.href = mailto;
  });
}
