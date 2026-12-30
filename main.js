//  =================================== toggle menu ======================

let  menuIcon = document.querySelector('.harmburger-menu');
let navbar=document.querySelector('.navbar');

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('bx-x');
   navbar.classList.toggle('active');
}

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
            document.querySelector('header nav a[href*= '+id+']').classList.add('active')
        });
    };
 });

//  =================================== sticky navbar ======================

let header =document.querySelector('header');
header.classList.toggle('sticky',window.scrollY > 100);


};

// =============== remove toggle icon and when click navbar link (scroll) ===================//

menuIcon.onclick = () =>{
    menuIcon.classList.remove ('bx-x');
    navbar.classList.remove('active');
}

// =============== scroll reveal ================//
 ScrollReaveal({
    reset:true,
    distance:'80px',
    duration:2000,
    delay:200
 });

 scrollReaveal().reaveal  ('.home-content, .heading',{origin:'top'});
 scrollReaveal().reaveal ('.home-img,.services-container ,.portifolio-box, .contact form',  {origin:'bottom' });
 scrollReaveal().reaveal ('.home-content h1, .about-img',  {origin:'left' });
 scrollReaveal().reaveal ('.home-content p,.about-content',  {origin:'right' });



// ============= Typed Js ===============================//

const typed = new Typed('.multiple-text',{
    strings:['Ai Engineer ', 'Software-Developer' ,' Graphic Designer',' Social Media Markerting'],
    typedSpeed:100,
    backSpeed:100,
    backDelayed:1000,
    loop:true
});






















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

form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    if (!checkInputs()) {
        status.textContent = "Please complete all required fields correctly.";
        fields.find((field) => !field.checkValidity())?.focus();
        return;
    }

    const subject = document.getElementById("subject").value.trim();
    const body = [
        `Full name: ${document.getElementById("name").value.trim()}`,
        `Email: ${document.getElementById("email").value.trim()}`,
        `Phone number: ${document.getElementById("phone").value.trim()}`,
        "",
        document.getElementById("message").value.trim()
    ].join("\n");

    window.location.href = `mailto:yellewatarsizio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});