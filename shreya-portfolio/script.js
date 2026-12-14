
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Shreya's Data Analyst Portfolio!");

    // Project button interaction
    const projectButton = document.querySelector(".hero .btn");

    if (projectButton) {
        projectButton.addEventListener("click", function () {
            console.log("Exploring my projects!");
        });
    }

    // Navigation link interaction
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to " + link.textContent);
        });
    });

});
