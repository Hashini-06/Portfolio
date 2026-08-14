/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });

}


/* =========================
   CLOSE MENU AFTER CLICK
========================= */

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(
        ".project-card, .skill, .timeline-item, .achievement, .certificate, .glass"
    );


function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}


revealElements.forEach(element => {

    element.classList.add("reveal");

});


window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();


/* =========================
   SKILL BAR ANIMATION
========================= */

const skillSection =
    document.querySelector("#skills");

const progressBars =
    document.querySelectorAll(".progress");


let skillsAnimated = false;


function animateSkills() {

    if (!skillSection) return;

    const sectionTop =
        skillSection.getBoundingClientRect().top;

    if (
        sectionTop <
        window.innerHeight - 100 &&
        !skillsAnimated
    ) {

        progressBars.forEach(bar => {

            const width =
                bar.getAttribute("style");

            bar.style.width =
                width.match(/\d+/)[0] + "%";

        });

        skillsAnimated = true;

    }

}


window.addEventListener(
    "scroll",
    animateSkills
);

animateSkills();


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
    document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (
            window.scrollY >= sectionTop
        ) {

            current =
                section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.style.color = "#ddd";

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.style.color = "#a78bfa";

        }

    });

});


/* =========================
   CURRENT YEAR
========================= */

const year =
    document.querySelector("#year");

if (year) {

    year.textContent =
        new Date().getFullYear();

}