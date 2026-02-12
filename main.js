// 1) Ano no footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2) Scroll reveal (entra na tela -> adiciona classe "in")
const elements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        for (const e of entries) {
            if (e.isIntersecting) e.target.classList.add("in");
        }
    }, {
        threshold: 0.12
    }
);

elements.forEach((el) => observer.observe(el));