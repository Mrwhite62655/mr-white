
/* LOADING SCREEN */
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loader").classList.add("hide");
    }, 1200);
});

/* FAILSAFE: NEVER KEEP LOADING FOREVER */
setTimeout(function () {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.classList.add("hide");
    }
}, 5000);

/* ANIMATED PARTICLES */
const particleContainer = document.getElementById("particles");

for (let i = 0; i < 45; i++) {
    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";
    particle.style.animationDelay =
        Math.random() * 8 + "s";
    particle.style.opacity = Math.random();

    particleContainer.appendChild(particle);
}

/* ALWAYS START AT HOME */
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname);
}

window.addEventListener("pageshow", function () {
    window.scrollTo(0, 0);
});
