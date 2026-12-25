```javascript
// ===================================
// VELVET BREW - JAVASCRIPT
// ===================================

// 1. Mobile Navigation Toggle

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }

});

// 2. Close Menu After Clicking a Link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// 3. Close Menu When Clicking Outside

document.addEventListener("click", (event) => {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    }

});

// 4. Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

// 5. Scroll Animation for Sections

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".about, .menu-card, .feature-grid article, .experience, .review-grid article"
).forEach(element => {

    observer.observe(element);

});

// 6. Welcome Message in Console

console.log("Welcome to Velvet Brew Café!");
console.log("Fresh Coffee. Beautiful Moments. ❤️");
```

// TABLE RESERVATION SYSTEM

const reservationForm = document.getElementById("reservationForm");
const bookingDate = document.getElementById("bookingDate");

// Prevent selecting past dates
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Handle reservation form
reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value;
    const date = bookingDate.value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guests").value;

    const message = document.getElementById("reservationMessage");

    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent = "Please enter a valid 10-digit phone number.";
        return;
    }

    if (date < localToday) {
        message.textContent = "Please select a future date.";
        return;
    }

    message.innerHTML =
        "☕ Thank you, " + name + "!<br>" +
        "Your reservation request has been received.<br>" +
        "Date: " + date + "<br>" +
        "Time: " + time + "<br>" +
        "Guests: " + guests + "<br>" +
        "Our café will contact you to confirm availability.";

    reservationForm.reset();
    bookingDate.min = localToday;

});
