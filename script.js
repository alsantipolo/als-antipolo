/* =========================================
   ALS – ANTIPOLO CITY
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       ELEMENTS
    ===================================== */

    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const backToTop = document.getElementById("backToTop");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const revealElements = document.querySelectorAll(".reveal");
    const yearElement = document.getElementById("currentYear");


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

            menuToggle.classList.toggle("active", isOpen);

        });


        // Close menu when a navigation link is clicked
        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });


        // Close menu when clicking outside
        document.addEventListener("click", (event) => {

            const clickedInsideNav =
                mainNav.contains(event.target);

            const clickedMenuButton =
                menuToggle.contains(event.target);

            if (
                !clickedInsideNav &&
                !clickedMenuButton &&
                mainNav.classList.contains("open")
            ) {

                mainNav.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* =====================================
       HEADER SCROLL EFFECT
    ===================================== */

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener(
        "scroll",
        handleHeaderScroll,
        { passive: true }
    );

    handleHeaderScroll();


    /* =====================================
       ACTIVE NAVIGATION
    ===================================== */

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const target =
                link.getAttribute("href");

            if (target === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();


    /* =====================================
       SCROLL REVEAL
    ===================================== */

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("visible");

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================
       BACK TO TOP
    ===================================== */

    function handleBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener(
        "scroll",
        handleBackToTop,
        { passive: true }
    );

    handleBackToTop();


    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       CURRENT YEAR
    ===================================== */

    if (yearElement) {
        yearElement.textContent =
            new Date().getFullYear();
    }


    /* =====================================
       SMOOTH INTERNAL LINKS
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            const headerHeight =
                header ? header.offsetHeight : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    /* =====================================
       CARD STAGGER ANIMATION
    ===================================== */

    const cardGroups = [
        ".quick-grid .reveal",
        ".program-grid .reveal",
        ".announcement-grid .reveal"
    ];

    cardGroups.forEach(selector => {

        const cards =
            document.querySelectorAll(selector);

        cards.forEach((card, index) => {

            card.style.transitionDelay =
                `${index * 80}ms`;

        });

    });


    /* =====================================
       ESC KEY - CLOSE MOBILE MENU
    ===================================== */

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            mainNav &&
            mainNav.classList.contains("open")
        ) {

            mainNav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.focus();

        }

    });

});


/* =========================================
   ALS – ANTIPOLO CITY
   REUSABLE HEADER + FOOTER
========================================= */


/* =========================================
   SPECIAL HEADER
========================================= */

function loadSpecialHeader() {

    const headerContainer =
        document.getElementById("special-header");

    if (!headerContainer) return;

    headerContainer.innerHTML = `

        <header class="site-header" id="siteHeader">

            <div class="container nav-container">

                <!-- BRAND -->
                <a href="index.html" class="brand">

                    <div class="brand-logo">
                        <span><img src="sdo-antipolo-logo.png"></span>
                    </div>

                    <div class="brand-logo">
                        <span><img src="als_logo.png"></span>
                    </div>

                    <div class="brand-text">
                        <strong>ALS – Antipolo City</strong>
                        <small>Alternative Learning System</small>
                    </div>

                </a>


                <!-- NAVIGATION -->
                <nav class="main-nav" id="mainNav">

                    <a href="index.html"
                       class="nav-link"
                       data-page="home">
                        Home
                    </a>

                    
                    <a href="issuances.html"
                       class="nav-link"
                       data-page="issuances">
                        Issuances
                    </a>

                    <a href="about.html"
                       class="nav-link"
                       data-page="about">
                        About ALS
                    </a>

                    <a href="dashboard.html"
                       class="nav-link"
                       data-page="dashboard">
                        Dashboard
                    </a>

                    <a href="programs.html"
                       class="nav-link"
                       data-page="programs">
                        Programs
                    </a>

                    <a href="learning-centers.html"
                       class="nav-link"
                       data-page="learning-centers">
                        Learning Centers
                    </a>

                    <a href="announcements.html"
                       class="nav-link"
                       data-page="announcements">
                        Announcements
                    </a>

                    <a href="#contact"
                       class="nav-link"
                       data-page="contact">
                        Contact Us
                    </a>

                    <a href="organizational chart.html"
                       class="nav-link"
                       data-page="organizational chart">
                        Organizational Chart
                    </a>

                </nav>


                <!-- MOBILE MENU -->
                <button
                    class="menu-toggle"
                    id="menuToggle"
                    aria-label="Open navigation menu"
                    aria-expanded="false">

                    <span></span>
                    <span></span>
                    <span></span>

                </button>

            </div>

        </header>

    `;

    initializeHeader();

}


/* =========================================
   SPECIAL FOOTER
========================================= */

function loadSpecialFooter() {

    const footerContainer =
        document.getElementById("special-footer");

    if (!footerContainer) return;

    footerContainer.innerHTML = `

        <footer class="site-footer" id="contact">

            <div class="container footer-grid">


                <!-- BRAND -->
                <div class="footer-brand">

                    <a href="index.html"
                       class="brand footer-logo">

                        <div class="brand-logo">
                            <span><img src="sdo-antipolo-logo.png"></span>
                        </div>

                        <div class="brand-logo">
                            <span><img src="als_logo.png"></span>
                        </div>




                        <div class="brand-text">

                            <strong>
                                ALS – Antipolo City
                            </strong>

                            <small>
                                Alternative Learning System
                            </small>

                        </div>

                    </a>


                    <p>
                        Providing accessible, inclusive,
                        and quality learning opportunities
                        for every learner.
                    </p>


                    <!-- SOCIAL MEDIA -->

                    <div class="social-links">

                        <a href="#"
                           aria-label="Facebook">

                            <i class="fa-brands fa-facebook-f"></i>

                        </a>

                        <a href="#"
                           aria-label="Messenger">

                            <i class="fa-brands fa-facebook-messenger"></i>

                        </a>

                        <a href="#"
                           aria-label="Email">

                            <i class="fa-solid fa-envelope"></i>

                        </a>

                    </div>

                </div>


                <!-- QUICK LINKS -->

                <div class="footer-column">

                    <h3>Quick Links</h3>

                    <a href="index.html">
                        Home
                    </a>

                    <a href="about.html">
                        About ALS
                    </a>

                    <a href="programs.html">
                        Programs
                    </a>

                    <a href="learning-centers.html">
                        Learning Centers
                    </a>

                    <a href="announcements.html">
                        Announcements
                    </a>

                </div>


                <!-- CONTACT -->

                <div class="footer-column">

                    <h3>Contact Us</h3>

                    <div class="footer-contact">

                        <i class="fa-solid fa-location-dot"></i>

                        <span>
                            Antipolo City, Rizal
                        </span>

                    </div>


                    <div class="footer-contact">

                        <i class="fa-solid fa-envelope"></i>

                        <span>
                            antipolo.als@deped.gov.ph
                        </span>

                    </div>


                    <div class="footer-contact">

                        <i class="fa-solid fa-phone"></i>

                        <span>
                            09XX XXX XXXX
                        </span>

                    </div>

                </div>


                <!-- OFFICE HOURS -->

                <div class="footer-column">

                    <h3>Office Hours</h3>

                    <p class="office-hours">

                        Monday – Friday<br>
                        8:00 AM – 5:00 PM

                    </p>


                    <span class="footer-note">

                        Serving the ALS community
                        of Antipolo City

                    </span>

                </div>

            </div>


            <!-- COPYRIGHT -->

            <div class="footer-bottom">

                <div class="container footer-bottom-content">

                    <p>

                        ©
                        <span id="currentYear"></span>
                        ALS – Antipolo City.
                        All Rights Reserved.

                    </p>


                    <p>

                        Alternative Learning System

                    </p>

                </div>

            </div>

        </footer>

    `;

    updateCopyrightYear();

}


/* =========================================
   HEADER FUNCTIONS
========================================= */

function initializeHeader() {

    const header =
        document.getElementById("siteHeader");

    const menuToggle =
        document.getElementById("menuToggle");

    const mainNav =
        document.getElementById("mainNav");

    const navLinks =
        document.querySelectorAll(".nav-link");


    /* -------------------------------------
       MOBILE MENU
    ------------------------------------- */

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                mainNav.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });


        /* Close menu after clicking */

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* -------------------------------------
       HEADER SCROLL EFFECT
    ------------------------------------- */

    function headerScroll() {

        if (!header) return;

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        headerScroll,
        { passive: true }
    );

    headerScroll();


    /* -------------------------------------
       ACTIVE PAGE
    ------------------------------------- */

    setActivePage();

}


/* =========================================
   ACTIVE PAGE DETECTION
========================================= */

function setActivePage() {

    const navLinks =
        document.querySelectorAll(".nav-link");

    const currentPage =
        window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();


    let pageName = "home";


    if (
        currentPage === "" ||
        currentPage === "index.html"
    ) {

        pageName = "home";

    } else if (
        currentPage === "about.html"
    ) {

        pageName = "about";

    } else if (
        currentPage === "dashboard.html"
    ) {

        pageName = "dashboard";
    
    } else if (
        currentPage === "issuances.html"
    ) {

        pageName = "issuances";

    } else if (
        currentPage === "programs.html"
    ) {

        pageName = "programs";

    } else if (
        currentPage === "learning-centers.html"
    ) {

        pageName = "learning-centers";

    } else if (
        currentPage === "announcements.html"
    ) {

        pageName = "announcements";

    } else if (
        currentPage === "contact.html"
    ) {

        pageName = "contact";

    }


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.dataset.page === pageName
        ) {

            link.classList.add("active");

        }

    });

}


/* =========================================
   COPYRIGHT YEAR
========================================= */

function updateCopyrightYear() {

    const year =
        document.getElementById("currentYear");

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }

}


/* =========================================
   BACK TO TOP
========================================= */

function initializeBackToTop() {

    const button =
        document.getElementById("backToTop");

    if (!button) return;


    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 500) {

                button.classList.add("show");

            } else {

                button.classList.remove("show");

            }

        },
        { passive: true }
    );


    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


/* =========================================
   SCROLL REVEAL
========================================= */

function initializeRevealAnimations() {

    const elements =
        document.querySelectorAll(".reveal");


    if (
        !("IntersectionObserver" in window)
    ) {

        elements.forEach(element => {

            element.classList.add("visible");

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin:
                    "0px 0px -40px 0px"
            }
        );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================
   INITIALIZE EVERYTHING
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadSpecialHeader();

        loadSpecialFooter();

        initializeBackToTop();

        initializeRevealAnimations();

    }
);



