const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

// Open and close navigation menu
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

// Close menu after clicking a navigation link
const links = navLinks.querySelectorAll("a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";

    });

});