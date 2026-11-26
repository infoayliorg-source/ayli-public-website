
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("mobileMenuButton");
    const navigation = document.querySelector(".main-navigation");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("show");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuButton.textContent = isOpen ? "×" : "☰";
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("show");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.textContent = "☰";
        });
    });
});
