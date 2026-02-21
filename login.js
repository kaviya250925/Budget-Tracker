// Function to toggle between login and signup forms
function toggleForms() {
    const loginContainer = document.getElementById('login-container');
    const signupContainer = document.getElementById('signup-container');
    loginContainer.classList.toggle('hidden');
    signupContainer.classList.toggle('hidden');
}

// Handle Signup form submission
document.getElementById('signupForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const newUsername = document.getElementById('new-username').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Check if passwords match
    if (newPassword !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    // Check if the username already exists
    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(user => user.username === newUsername)) {
        alert('Username already exists!');
        return;
    }

    // Store the new user in localStorage
    users.push({ username: newUsername, password: newPassword });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Signup successful!');
    toggleForms(); // Switch to login form
});

// Handle Login form submission
document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user exists and credentials match
    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
        alert(`Welcome back, ${username}!`);
        window.location.href="home.html";
    } else {
        alert('Invalid username or password!');
    }
});
