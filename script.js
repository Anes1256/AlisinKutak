// Scroll animacije
window.addEventListener("scroll", () => {
    const heroText = document.querySelector(".hero-text");
    const heroImage = document.querySelector(".hero-image");
    const scrollPos = window.scrollY + window.innerHeight;

    if (scrollPos > heroText.offsetTop + 100) {
        heroText.style.opacity = 1;
        heroText.style.transform = "translateX(0)";
    }

    if (scrollPos > heroImage.offsetTop + 100) {
        heroImage.style.opacity = 1;
        heroImage.style.transform = "translateX(0)";
    }
});
