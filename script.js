// --- Mobile Menu Toggle ---
function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}

// --- Modal Logic ---
const modal = document.getElementById("orderModal");

function openModal(service, price) {
  document.getElementById("modalServiceName").innerText =
    `${service} - Boshlang'ich narx: ${price}`;
  modal.style.display = "flex";
  // Small delay to allow display:flex to apply before adding opacity class
  setTimeout(() => modal.classList.add("active"), 10);
}

function closeModal() {
  modal.classList.remove("active");
  setTimeout(() => (modal.style.display = "none"), 300);
}

// Close modal when clicking outside
window.onclick = function (event) {
  if (event.target == modal) {
    closeModal();
  }
};

// --- Form Submit Simulation ---
function submitOrder(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const originalText = btn.innerText;

  btn.innerText = "Yuborilmoqda...";
  btn.style.opacity = "0.7";

  setTimeout(() => {
    alert(
      "Buyurtmangiz qabul qilindi! Tez orada menejerimiz siz bilan bog'lanadi.",
    );
    closeModal();
    btn.innerText = originalText;
    btn.style.opacity = "1";
    e.target.reset();
  }, 1500);
}

// --- FAQ Accordion Logic ---
function toggleFaq(element) {
  const item = element.parentElement;
  const isActive = item.classList.contains("active");

  // Close all other items
  document
    .querySelectorAll(".faq-item")
    .forEach((i) => i.classList.remove("active"));

  // Toggle current item
  if (!isActive) {
    item.classList.add("active");
  }
}

// --- Scroll Animation (Intersection Observer) ---
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.1 },
);

// Select all elements with 'reveal' class
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// --- Navbar Scroll Effect ---
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(5, 5, 7, 0.9)";
    nav.style.padding = "10px 30px";
  } else {
    nav.style.background = "rgba(10, 10, 12, 0.8)";
    nav.style.padding = "12px 30px";
  }
});
