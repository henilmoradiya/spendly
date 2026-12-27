// Mobile navigation menu
(function () {
    const navbar = document.querySelector(".navbar");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("nav-menu");
    if (!navbar || !toggle || !menu) return;

    function setOpen(open) {
        navbar.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", () => setOpen(!navbar.classList.contains("is-open")));

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (event) => {
        if (!navbar.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navbar.classList.contains("is-open")) {
            setOpen(false);
            toggle.focus();
        }
    });
})();
