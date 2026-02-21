document.getElementById("change-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Get form values
    const currentUsername = document.getElementById("current-username").value;
    const newUsername = document.getElementById("new-username").value;
    const currentPassword = document.getElementById("current-password").value;
    const newPassword = document.getElementById("new-password").value;

    // Validate the input fields
    if (currentUsername === "" || newUsername === "" || currentPassword === "" || newPassword === "") {
        document.getElementById("message").textContent = "All fields must be filled out.";
        document.getElementById("message").style.color = "red";
        return;
    }

    // Normally, here you would send the data to a server for processing (via an API call).
    // But for this example, we'll just display a success message.

    document.getElementById("message").textContent = "Username and password changed successfully!";
    document.getElementById("message").style.color = "green";

    // Clear the form after success
    document.getElementById("change-form").reset();
});
