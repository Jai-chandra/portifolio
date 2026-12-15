const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav a");
const header = document.querySelector("header");
const contactForm = document.querySelector(".contact form");

// Toggle mobile navigation menu
menuIcon.addEventListener("click", () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
});

// Highlight active navigation link on scroll and toggle sticky header
window.addEventListener("scroll", () => {
  const top = window.scrollY;

  sections.forEach((sec) => {
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
        if (activeLink) {
          activeLink.classList.add("active");
        }
      });
    }
  });

  header.classList.toggle("sticky", top > 100);

  // Close mobile menu when scrolling
  menuIcon.classList.remove("bx-x");
  navbar.classList.remove("active");
});

// Open pre-filled email client on contact form submission
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('input[placeholder="Full Name"]').value.trim();
    const email = contactForm.querySelector('input[placeholder="Email Address"]').value.trim();
    const phone = contactForm.querySelector('input[placeholder="Mobile Number"]').value.trim();
    const subject = contactForm.querySelector('input[placeholder="Subject"]').value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\n\n${message}`
    );

    window.location.href = `mailto:jayachandrasaragadam2803@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  });
}
