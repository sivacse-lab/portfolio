function sayHello() {
    alert("Hello! Thanks for visiting my portfolio 😊");
}
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // stop page refresh

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    alert(
        "Thank you, " + name + "!\n\n" +
        "Your message has been received.\n" +
        "We will contact you at: " + email
    );

    // clear form
    document.getElementById("contactForm").reset();
});
