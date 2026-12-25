document.addEventListener("DOMContentLoaded", function () {

    // ================= THEME TOGGLE =================

    const themeToggle = document.getElementById("themeToggle");

    function updateTheme() {
        if (!themeToggle) return;

        const isLight = document.body.classList.contains("light-mode");

        if (isLight) {
            themeToggle.innerHTML =
                '<i class="fa-solid fa-moon"></i> Dark Mode';

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );
        } else {
            themeToggle.innerHTML =
                '<i class="fa-solid fa-sun"></i> Light Mode';

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );
        }
    }

    try {
        const savedTheme = localStorage.getItem("portfolioTheme");

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    updateTheme();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const theme = document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

            try {
                localStorage.setItem("portfolioTheme", theme);
            } catch (error) {
                console.warn("Theme could not be saved.");
            }

            updateTheme();
        });
    }


    // ================= MOBILE NAVBAR =================

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {

            if (
                navbarCollapse &&
                navbarCollapse.classList.contains("show") &&
                window.bootstrap
            ) {
                const collapse =
                    window.bootstrap.Collapse.getOrCreateInstance(
                        navbarCollapse
                    );

                collapse.hide();
            }
        });
    });


    // ================= ACTIVE NAVIGATION =================

    const sections = document.querySelectorAll("section[id]");

    function updateNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            if (window.scrollY >= section.offsetTop - 150) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );
        });
    }

    window.addEventListener("scroll", updateNavigation);
    updateNavigation();


    // ================= BACK TO TOP =================

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {
        if (!backToTop) return;

        backToTop.classList.toggle("show", window.scrollY > 400);
    }

    window.addEventListener("scroll", updateBackToTop);
    updateBackToTop();


    // ================= PROJECT SLIDER =================

    const projectContainer =
        document.querySelector(".project-container");

    const leftArrow =
        document.querySelector(".left-arrow");

    const rightArrow =
        document.querySelector(".right-arrow");

    if (projectContainer) {

        function getScrollAmount() {

            const card =
                projectContainer.querySelector(".project-card");

            if (!card) return 300;

            return card.offsetWidth + 20;
        }

        if (leftArrow) {
            leftArrow.addEventListener("click", function () {

                projectContainer.scrollBy({
                    left: -getScrollAmount(),
                    behavior: "smooth"
                });
            });
        }

        if (rightArrow) {
            rightArrow.addEventListener("click", function () {

                projectContainer.scrollBy({
                    left: getScrollAmount(),
                    behavior: "smooth"
                });
            });
        }

        let isDragging = false;
        let startX = 0;
        let startScroll = 0;

        projectContainer.addEventListener(
            "mousedown",
            function (event) {

                if (event.target.closest("a, button")) return;

                isDragging = true;
                startX = event.pageX;
                startScroll = projectContainer.scrollLeft;
            }
        );

        window.addEventListener("mousemove", function (event) {

            if (!isDragging) return;

            const distance = event.pageX - startX;

            projectContainer.scrollLeft = startScroll - distance;
        });

        window.addEventListener("mouseup", function () {
            isDragging = false;
        });
    }


    // ================= CONTACT FORM =================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameField =
                document.getElementById("contactName");

            const emailField =
                document.getElementById("contactEmail");

            const subjectField =
                document.getElementById("contactSubject");

            const messageField =
                document.getElementById("contactMessage");

            if (
                !nameField ||
                !emailField ||
                !subjectField ||
                !messageField
            ) {
                console.error("Contact form fields are missing.");
                return;
            }

            const name = nameField.value.trim();
            const email = emailField.value.trim();
            const subject = subjectField.value.trim();
            const message = messageField.value.trim();

            if (!name || !email || !subject || !message) {
                alert("Please fill in all fields.");
                return;
            }

            const mailSubject = encodeURIComponent(subject);

            const mailBody = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            window.location.href =
                "mailto:arunamangam23@gmail.com" +
                "?subject=" + mailSubject +
                "&body=" + mailBody;
        });
    }


    // ================= CURRENT YEAR =================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // ================= SCROLL ANIMATIONS =================

    const revealElements = document.querySelectorAll(
        ".skill-card, " +
        ".soft-skill-card, " +
        ".experience-card, " +
        ".project-card, " +
        ".achievement-card, " +
        ".certificate-card, " +
        ".interest-card"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);
        });
    }

});
