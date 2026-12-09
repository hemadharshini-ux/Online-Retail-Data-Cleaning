function toggleMenu() {
    const nav = document.getElementById("navLinks");

    if (nav) {
        nav.classList.toggle("show");
    }
}

// Close mobile navigation after clicking a link
document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(".nav-links a");
    const nav = document.getElementById("navLinks");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (nav) {
                nav.classList.remove("show");
            }
        });
    });

});
