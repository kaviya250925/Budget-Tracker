// Optionally, you can add a script to handle form validation or confirmation messages
document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent the form from submitting to a server (for now)

    // Example form submission handling
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    if (name && email && subject && message) {
        alert("Thank you for contacting us! We will get back to you soon.");
        // Reset form after submission
        document.getElementById("contact-form").reset();
    } else {
        alert("Please fill in all fields.");
    }
});