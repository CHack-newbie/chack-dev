lucide.createIcons();
const zakladki = document.querySelectorAll(
    '.dock-item[href^="#"]'
);

zakladki.forEach(zakladka => {
    zakladka.addEventListener("click", () => {

        zakladki.forEach(element => {
            element.classList.remove("aktywny");
        });

        zakladka.classList.add("aktywny");
    });
});
document.addEventListener("mousemove", event => {

    document.body.style.setProperty(
        "--mouse-x", `${event.clientX}px`
    );

    document.body.style.setProperty(
        "--mouse-y", `${event.clientY}px`
    );

});


document.querySelectorAll(".portfolio-card").forEach(karta => {

    karta.addEventListener("pointermove", e => {

        if (e.pointerType !== "mouse") return;

        const rect = karta.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        karta.style.setProperty("--mouse-x", `${x}px`);
        karta.style.setProperty("--mouse-y", `${y}px`);

    });

});
const dockSekcje = [...document.querySelectorAll(
    '.dock a[href^="#"], nav a[href^="#"]'
)].map(link => ({
    link: link,
    sekcja: document.getElementById(
        link.getAttribute("href").slice(1)
    )
})).filter(element => element.sekcja);

const dockKlasa = dockSekcje.some(element =>
    element.link.classList.contains("aktywny")
) ? "aktywny" : "active";

function aktualizujDockScroll() {

    if (!dockSekcje.length) return;

    let aktualna = dockSekcje[0];

    dockSekcje.forEach(element => {

        const pozycja = element.sekcja
            .getBoundingClientRect().top;

        if (pozycja <= window.innerHeight * 0.45) {
            aktualna = element;
        }

    });

    if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        aktualna = dockSekcje[dockSekcje.length - 1];
    }

    dockSekcje.forEach(element => {
        element.link.classList.toggle(
            dockKlasa,
            element === aktualna
        );
    });

}

window.addEventListener("scroll", aktualizujDockScroll, {
    passive: true
});

window.addEventListener("resize", aktualizujDockScroll);

aktualizujDockScroll();
const revealElementy = document.querySelectorAll(
    ".portfolio-heading, .portfolio-card, .about-text, .about-skills"
);

if (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "IntersectionObserver" in window
) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.animate(
                [
                    {
                        opacity: 0,
                        translate: "0 35px"
                    },
                    {
                        opacity: 1,
                        translate: "0 0"
                    }
                ],
                {
                    duration: 800,
                    easing: "cubic-bezier(.16, 1, .3, 1)",
                    fill: "backwards"
                }
            );

            revealObserver.unobserve(entry.target);

        });

    }, {
        threshold: 0.1
    });

    revealElementy.forEach(element => {
        revealObserver.observe(element);
    });

}
const portfolioTranslations = new Map([

    ["Tworzę cyfrowe", "I create digital"],

    ["doświadczenia.", "experiences."],

    ["Nowoczesne strony internetowe. Minimalistyczny design. Interaktywne rozwiązania.",
     "Modern websites. Minimalist design. Interactive solutions."],

    ["Moje projekty", "My projects"],

    ["Wybrane", "Selected"],

    ["projekty.", "projects."],

    ["Moje projekty i rozwiązania internetowe.",
     "My projects and web solutions."],

    ["Nowoczesna strona studia detailingowego z interaktywnym konfiguratorem i rezerwacją.",
     "A modern automotive detailing website with an interactive configurator and booking system."],

    ["Responsywna strona serwisu komputerowego z interaktywnym kalkulatorem usług.",
     "A responsive computer repair website with an interactive service calculator."],

    ["Zobacz projekt", "View project"],

    ["Kod. Design.", "Code. Design."],

    ["Rozwój.", "Growth."],

    ["Jestem początkującym web developerem. Rozwijam swoje umiejętności w tworzeniu nowoczesnych stron internetowych, łącząc estetykę z interaktywnymi rozwiązaniami.",
     "I am an aspiring web developer, developing my skills in creating modern websites that combine aesthetics with interactive solutions."],

    ["Stawiam na minimalistyczny design, płynne animacje, responsywność i wygodę użytkownika.",
     "I focus on minimalist design, smooth animations, responsiveness and user experience."],

    ["Technologie", "Technologies"],

    ["Mój GitHub", "My GitHub"],

    ["Start", "Home"],

    ["Strona główna", "Home"],

    ["Projekty", "Projects"],

    ["O mnie", "About me"]

]);

const languageToggle = document.querySelector(
    "[data-language-toggle]"
);

const languageNodes = [];

const languageWalker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
);

while (languageWalker.nextNode()) {

    const node = languageWalker.currentNode;

    if (node.parentElement.closest(
        "script, style, [data-language-toggle]"
    )) continue;

    const original = node.nodeValue;

    const key = original.trim().replace(/\s+/g, " ");

    if (portfolioTranslations.has(key)) {

        languageNodes.push({
            node,
            original,
            translated:
                original.match(/^\s*/)[0] +
                portfolioTranslations.get(key) +
                original.match(/\s*$/)[0]
        });

    }

}

const languageAttributes = [];

document.querySelectorAll(
    "[data-tooltip], [aria-label], [title]"
).forEach(element => {

    ["data-tooltip", "aria-label", "title"].forEach(attribute => {

        const value = element.getAttribute(attribute);

        if (portfolioTranslations.has(value)) {

            languageAttributes.push({
                element,
                attribute,
                original: value,
                translated: portfolioTranslations.get(value)
            });

        }

    });

});

let portfolioLanguage = "pl";

try {
    if (localStorage.getItem("chack-language") === "en") {
        portfolioLanguage = "en";
    }
} catch {}

function updatePortfolioLanguage() {

    const english = portfolioLanguage === "en";

    document.documentElement.lang = portfolioLanguage;

    languageNodes.forEach(item => {
        item.node.nodeValue = english
            ? item.translated
            : item.original;
    });

    languageAttributes.forEach(item => {
        item.element.setAttribute(
            item.attribute,
            english ? item.translated : item.original
        );
    });

    if (languageToggle) {
        languageToggle.textContent = english ? "PL" : "EN";

        languageToggle.setAttribute(
            "aria-label",
            english ? "Switch to Polish" : "Przełącz na angielski"
        );
    }

    try {
        localStorage.setItem(
            "chack-language",
            portfolioLanguage
        );
    } catch {}

}

if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        portfolioLanguage =
            portfolioLanguage === "pl" ? "en" : "pl";

        updatePortfolioLanguage();

    });

}

updatePortfolioLanguage();