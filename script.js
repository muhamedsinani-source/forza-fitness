const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuButton.addEventListener("click", function () {
  const menuIsOpen = siteNav.classList.toggle("show");
  menuButton.setAttribute("aria-expanded", menuIsOpen);
  menuButton.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
});

const navLinks = siteNav.querySelectorAll("a");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("show");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  });
});

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const answerId = button.getAttribute("aria-controls");
    const answer = document.getElementById(answerId);
    const answerIsOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", !answerIsOpen);
    answer.hidden = answerIsOpen;
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();