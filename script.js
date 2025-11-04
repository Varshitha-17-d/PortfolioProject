document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name && email && message) {
        alert("✅ Thank you for your message, " + name + "!");
        document.getElementById("contactForm").reset();
    } else {
        alert("⚠ Please fill all fields.");
    }
});