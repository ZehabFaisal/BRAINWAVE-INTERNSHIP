function alertMessage() {
    alert("Thank you for your interest! Online booking is coming soon.");
}

document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const topBtn = document.createElement('button');
topBtn.textContent = "⬆ Scroll Up";
topBtn.id = "scrollTopBtn";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 15px";
topBtn.style.background = "orange";
topBtn.style.color = "white";
topBtn.style.border = "none";
topBtn.style.borderRadius = "5px";
topBtn.style.display = "none";
topBtn.style.cursor = "pointer";

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const form = document.querySelector('form');
form.addEventListener('submit', function (e) {
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
        e.preventDefault();
        alert("Please fill in all fields before submitting.");
    }
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        e.preventDefault();
        alert("Please fill in all required fields (Name, Email, and Message).");
    } 
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        e.preventDefault();
        alert("Please enter a valid email address.");
    } 
    else {
        alert("Thank you! Your message has been sent.");
    }
});
