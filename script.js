

// Display the current year in the footer
document.getElementById("year").textContent =
    new Date().getFullYear();


// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Close mobile navigation after clicking a link
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (window.innerWidth < 992) {
            const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            menu.hide();
        }
    });
});


// Enquiry Form
const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
    }

    formMessage.textContent =
        "Thank you! This demo form is working, but enquiries are not yet being sent to the school.";

    formMessage.style.color = "#145c3b";
    formMessage.style.fontWeight = "600";

    enquiryForm.reset();
});
