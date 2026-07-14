let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll) {
        // Scrolling down
        header.classList.add("hide");
    } else {
        // Scrolling up
        header.classList.remove("hide");
    }

    lastScroll = currentScroll;
});