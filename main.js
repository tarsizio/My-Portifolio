// ===== mobile menu =====
const menuIcon = document.querySelector('.harmburger-menu');
const navbar = document.querySelector('.navbar');

function setMenu(open) {
    navbar.classList.toggle('active', open);
    menuIcon.setAttribute('aria-expanded', String(open));
}

menuIcon.setAttribute('aria-label', 'Toggle navigation');
menuIcon.addEventListener('click', () => setMenu(!navbar.classList.contains('active')));
navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
});

// ===== active link and sticky header =====
let sections =   document.querySelectorAll('section');
let navLinks =  document.querySelectorAll ('header nav a');

 window.onscroll = () => {
    sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');


    if(top >= offset && top < offset + height) {
        navLinks.forEach(links => {
            links.classList.remove('active');
            const activeLink = document.querySelector('header nav a[href="#' + id + '"]');
            if (activeLink) activeLink.classList.add('active');
        });
    };
 });

//  =================================== sticky navbar ======================

let header =document.querySelector('header');
header.classList.toggle('sticky',window.scrollY > 100);


};

// ===== reveal on scroll =====
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('show');
            observer.unobserve(e.target);
        }
    }), { threshold: 0.1 });
    document.querySelectorAll('.home-content, .home-img, .about-img, .about-content, .heading, .services-container, .portfolio-box, .contact form')
        .forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}

// ===== typing animation =====
const typedEl = document.querySelector('.multiple-text');
const roles = ['AI Engineer', 'Software Developer', 'Graphic Designer', 'Social Media Marketer'];
let role = 0, length = 0, deleting = false;

(function type() {
    const word = roles[role];
    length += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, length);
    let wait = 100;
    if (length === word.length) { deleting = true; wait = 1000; }
    else if (length === 0) { deleting = false; role = (role + 1) % roles.length; }
    setTimeout(type, wait);
})();

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const fields = Array.from(form.querySelectorAll(".item"));

function checkInputs() {
    let valid = true;

    for (const field of fields) {
        const fieldValid = field.checkValidity();
        field.classList.toggle("error", !fieldValid);
        field.parentElement.classList.toggle("error", !fieldValid);
        valid = valid && fieldValid;
    }

    return valid;
}

for (const field of fields) {
    field.addEventListener("input", () => {
        const fieldValid = field.checkValidity();
        field.classList.toggle("error", !fieldValid);
        field.parentElement.classList.toggle("error", !fieldValid);
    });
}

function showPopup(text) {
    const popup = document.getElementById("popup");
    document.getElementById("popup-message").textContent = text;
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 10000);
}

function setLoading(isLoading) {
    const overlay = document.getElementById("loading-overlay");
    const controls = form.querySelectorAll("input, textarea, button");
    const pageControls = document.querySelectorAll("a, button, input, textarea, select");

    document.body.classList.toggle("loading-active", isLoading);
    form.setAttribute("aria-busy", String(isLoading));
    overlay.classList.toggle("show", isLoading);
    overlay.setAttribute("aria-hidden", String(!isLoading));

    controls.forEach(control => { control.disabled = isLoading; });
    pageControls.forEach(control => {
        if (isLoading) {
            control.dataset.loadingTabIndex = control.hasAttribute("tabindex")
                ? control.getAttribute("tabindex")
                : "";
            control.setAttribute("tabindex", "-1");
        } else if (control.dataset.loadingTabIndex !== undefined) {
            const originalTabIndex = control.dataset.loadingTabIndex;
            if (originalTabIndex) control.setAttribute("tabindex", originalTabIndex);
            else control.removeAttribute("tabindex");
            delete control.dataset.loadingTabIndex;
        }
    });

    if (isLoading) {
        overlay.focus();
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    if (!checkInputs()) {
        status.textContent = "Please complete all required fields correctly.";
        fields.find((field) => !field.checkValidity())?.focus();
        return;
    }

    const data = Object.fromEntries(new FormData(form));
    data._subject = `Portfolio message: ${data.subject}`;
    data._template = "table";

    setLoading(true);
    status.textContent = "Sending...";

    fetch("https://formsubmit.co/ajax/4a363a34823d554cb1bad15a0c9907b6", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
    })
        .then((response) => response.json())
        .then((result) => {
            if (String(result.success) !== "true") throw new Error(result.message);
            form.reset();
            status.textContent = "";
            setLoading(false);
            showPopup("Email submitted successfully. I'll be in touch shortly.");
        })
        .catch((error) => {
            setLoading(false);
            status.textContent = `Message not sent. ${error.message} You can also email yellewatarsizio@gmail.com.`;
        })
        .finally(() => {
            setLoading(false);
        });
});
