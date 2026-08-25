/* ===========================================
   PORTFOLIO JAVASCRIPT
   =========================================== */

// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (menuBtn.innerHTML.includes("bars")) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML =
            '<i class="fas fa-bars"></i>';

    });

});


// ===============================
// Typing Animation
// ===============================

const typing = document.getElementById("typing");

const words = [
    "AI & ML Student",
    "Web Developer",
    "Python Programmer",
    "SQL Developer",
    "Data Engineering Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typing.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typeEffect,
        deleting ? 60 : 120);

}

typeEffect();


// ===============================
// Sticky Navbar
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background =
            "rgba(8,12,25,.95)";

        header.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.35)";

    } else {

        header.style.background =
            "rgba(8,12,25,.65)";

        header.style.boxShadow = "none";

    }

});


// ===============================
// Reveal Animation
// ===============================

const reveals =
    document.querySelectorAll(
        "section,.skill-card,.project-card,.education-card,.certificate-card"
    );

function reveal() {

    const trigger =
        window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top =
            item.getBoundingClientRect().top;

        if (top < trigger) {

            item.classList.add("fade-in");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


// ===============================
// Active Navigation
// ===============================

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(sec => {

        const top = sec.offsetTop - 150;

        if (scrollY >= top) {

            current = sec.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// Back To Top Button
// ===============================

const topBtn =
    document.createElement("button");

topBtn.id = "topBtn";

topBtn.innerHTML =
    '<i class="fas fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===============================
// Skill Card Hover Animation
// ===============================

const cards =
    document.querySelectorAll(".skill-card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        card.style.background =
            `radial-gradient(circle at ${x}px ${y}px,
            rgba(6,182,212,.25),
            rgba(255,255,255,.05))`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =
            "rgba(255,255,255,.08)";

    });

});


// ===============================
// Smooth Fade Hero
// ===============================

window.addEventListener("load", () => {

    document.body.classList.add("fade-in");

});


// ===============================
// Contact Form
// ===============================

const form =
    document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert(
            "Thank you! Your message has been received."
        );

        form.reset();

    });

}


// ===============================
// Console Message
// ===============================

console.log(
`====================================

Welcome to Avdesh's Portfolio

Built using
HTML
CSS
JavaScript

====================================`
);