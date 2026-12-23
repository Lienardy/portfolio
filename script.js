const Certificates = [
    {
        image: "images/Certificates/HTML.png",
        title: "HTML",
        description: "Certification in HTML and fundamental web structure."
    },
    {
        image: "images/Certificates/CSS.png",
        title: "CSS",
        description: "Certification in CSS and website styling."
    },
    {
        image: "images/Certificates/JavaScript.png",
        title: "JavaScript",
        description: "Certification in JavaScript and basic programming logic."
    },
    {
        image: "images/Certificates/Python.png",
        title: "Python",
        description: "Certification in Python programming."
    },
    {
        image: "images/Certificates/Intro to programming.png",
        title: "Introduction to Programming",
        description: "Certification in fundamental programming concepts."
    },
    {
        image: "images/Certificates/AI Fundamentals.png",
        title: "AI Fundamentals",
        description: "Certification in Artificial Intelligence fundamentals."
    }
];

const organizationActivities = [
    {
        image: "images/organization/activity1.jpeg",
        title: "Student Union ISB",
        description: "All HOD SUISB 2025-2026"
    },
    {
        image: "images/organization/activity2.jpeg",
        title: "Student Union ISB",
        description: "All HOD SUISB 2026-2027"
    },
    {
        image: "images/organization/activity3.jpeg",
        title: "DPC Patria Berau",
        description: "Documentation of my activities in IKN with DPC Patria Berau."
    },
    {
        image: "images/organization/activity4.jpeg",
        title: "DPC Patria Berau",
        description: "Documentation of Porseni Patria 2025"
    },
    {
        image: "images/organization/activity5.png",
        title: "DPC Patria Berau",
        description: "Appreciation for my contributions as Treasurer of DPC Patria Berau."
    }
];

const committeeActivities = [
    {
        image: "images/committee/activity1.jpeg",
        title: "Indonesia Tipitaka Chanting",
        description: "Documentation of my involvement in committee activities and event management."
    },
    {
        image: "images/committee/activity2.jpeg",
        title: "Bazzar Waisak",
        description: "Documentation of my involvement as Treasurer in Bazzar Waisak."
    },
    {
        image: "images/committee/activity3.jpeg",
        title: "Rise of Merah Putih",
        description: "Documentation of my involvement as Head of Committee in Rise of Merah Putih."
    },
    {
        image: "images/committee/activity4.jpeg",
        title: "SPARC",
        description: "Documentation of my involvement in the Event Division of SPARC."
    },
    {
        image: "images/committee/activity5.jpeg",
        title: "EPIC National",
        description: "Documentation of my involvement as Treasurer of EPIC National."
    }
];

const menu = document.querySelector(".menu");
const links = document.querySelectorAll("#navigation a");
const sections = [...document.querySelectorAll("main section")];

function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
links.forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menu.focus();
    }
});

function updateNavigation() {
    const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atBottom ? sections.at(-1) :
        sections.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.35).at(-1) || sections[0];

    links.forEach(link => {
        const active = link.hash === "#" + current.id;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

// Ketiga galeri memakai kontrol yang sama. Urutan kartu panitia mengikuti data-index.
function setupGallery(name, items, cards = []) {
    const field = suffix => document.getElementById(name.toLowerCase() + suffix);
    const image = field("Image");
    let index = 0;

    function show(position) {
        index = (position + items.length) % items.length;
        const item = items[index];
        image.src = item.image;
        image.alt = name === "Certificate" ? item.title + " certificate" : item.description;
        field("Number").textContent = (index + 1) + " / " + items.length;
        field("Title").textContent = item.title;
        field("Description").textContent = item.description;
        cards.forEach(card => {
            const active = Number(card.dataset.index) === index;
            card.classList.toggle("active", active);
            card.setAttribute("aria-pressed", String(active));
        });
    }

    function step(delta) {
        show(index + delta);
        const card = cards[index];
        if (card && card.parentElement.scrollHeight > card.parentElement.clientHeight) {
            const list = card.parentElement;
            list.scrollTop += card.getBoundingClientRect().top - list.getBoundingClientRect().top;
        }
    }

    document.getElementById("prev" + name).addEventListener("click", () => step(-1));
    document.getElementById("next" + name).addEventListener("click", () => step(1));
    cards.forEach(card => {
        card.addEventListener("click", () => show(Number(card.dataset.index)));
        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                card.click();
            }
        });
    });
    show(0);
}

setupGallery("Certificate", Certificates);
setupGallery("Organization", organizationActivities);
setupGallery("Committee", committeeActivities, document.querySelectorAll(".committee-card"));
