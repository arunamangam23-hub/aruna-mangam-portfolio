// ==================================================
// PROJECT SLIDER
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

    const projectsGrid = document.querySelector(".projects-grid");
    const leftArrow = document.querySelector(".left-arrow");
    const rightArrow = document.querySelector(".right-arrow");

    // Move projects left
    if (leftArrow && projectsGrid) {
        leftArrow.addEventListener("click", function () {
            projectsGrid.scrollBy({
                left: -projectsGrid.clientWidth,
                behavior: "smooth"
            });
        });
    }

    // Move projects right
    if (rightArrow && projectsGrid) {
        rightArrow.addEventListener("click", function () {
            projectsGrid.scrollBy({
                left: projectsGrid.clientWidth,
                behavior: "smooth"
            });
        });
    }

    // Mouse drag functionality
    if (projectsGrid) {

        let isDragging = false;
        let startX = 0;
        let scrollLeft = 0;

        projectsGrid.addEventListener("mousedown", function (event) {
            isDragging = true;
            startX = event.pageX - projectsGrid.offsetLeft;
            scrollLeft = projectsGrid.scrollLeft;
        });

        projectsGrid.addEventListener("mouseleave", function () {
            isDragging = false;
        });

        projectsGrid.addEventListener("mouseup", function () {
            isDragging = false;
        });

        projectsGrid.addEventListener("mousemove", function (event) {

            if (!isDragging) return;

            event.preventDefault();

            const x = event.pageX - projectsGrid.offsetLeft;
            const walk = (x - startX) * 1.5;

            projectsGrid.scrollLeft = scrollLeft - walk;
        });
    }


    // ==================================================
    // EMAILJS CONTACT FORM
    // ==================================================

    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");
    const sendAnotherMessage = document.getElementById("sendAnotherMessage");

    // Your EmailJS configuration
    const PUBLIC_KEY = "rhCdhBX54QAm-kLR0";
    const SERVICE_ID = "service_5m8or8c";
    const TEMPLATE_ID = "naitdvb";

    // Your receiving email address
    const RECIPIENT_EMAIL = "arunamangam01@gmail.com";

    if (!contactForm) {
        console.error("Contact form not found.");
        return;
    }

    if (typeof emailjs === "undefined") {
        console.error("EmailJS library is not loaded.");
        return;
    }

    // Initialize EmailJS
    emailjs.init({
        publicKey: PUBLIC_KEY
    });


    // Submit contact form
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!submitButton || submitButton.disabled) {
            return;
        }

        // Get form values
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        // Validate fields
        if (!name || !email || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        // Save original button content
        const originalButtonContent = submitButton.innerHTML;

        // Show sending status
        submitButton.disabled = true;
        submitButton.innerHTML =
            'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';


        // EmailJS template parameters
        const templateParams = {
            to_email: RECIPIENT_EMAIL,
            name: name,
            email: email,
            subject: subject,
            message: message
        };


        // Send email using EmailJS
        emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            templateParams
        )

        .then(function (response) {

            console.log("Email sent successfully:", response);

            // Hide contact form
            contactForm.style.display = "none";

            // Display success message
            if (contactSuccess) {
                contactSuccess.style.display = "block";
            }

        })

        .catch(function (error) {

            console.error("EmailJS sending error:", error);

            alert(
                "Sorry! Your message could not be sent. Please try again."
            );

        })

        .finally(function () {

            // Restore button
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonContent;

        });

    });


    // ==================================================
    // SEND ANOTHER MESSAGE
    // ==================================================

    if (sendAnotherMessage) {

        sendAnotherMessage.addEventListener("click", function () {

            // Reset form fields
            contactForm.reset();

            // Hide success message
            if (contactSuccess) {
                contactSuccess.style.display = "none";
            }

            // Show contact form again
            contactForm.style.display = "";

        });

    }

});