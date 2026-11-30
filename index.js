document.addEventListener("DOMContentLoaded", function() {
    // Current URL pathname theke file name ber kora
    let currentPage = window.location.pathname.split("/").pop();

    // Default page handle kora (jodi direct domain ba root URL e thake)
    if (currentPage === "" || currentPage === "index.html") {
        currentPage = "index.html";
    }

    // Shob nav-link dhora
    const navLinks = document.querySelectorAll("#navbar .nav-link");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");
        
        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
        
const heroVideo = document.querySelector(".hero-video");

if (heroVideo) {
    heroVideo.addEventListener("loadedmetadata", () => {
        heroVideo.playbackRate = 0.65;
    });

    heroVideo.addEventListener("ended", () => {
        heroVideo.pause();
    });
}

    });
});
