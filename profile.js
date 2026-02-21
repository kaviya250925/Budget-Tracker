// DOM Elements
const profilePicEl = document.getElementById('profile-pic');
const editPicBtn = document.getElementById('edit-pic-btn');
const editForm = document.getElementById('edit-form');
const saveProfileBtn = document.getElementById('save-profile');
const cancelEditBtn = document.getElementById('cancel-edit');
const userNameEl = document.getElementById('user-name');
const userEmailEl = document.getElementById('user-email');
const editNameInput = document.getElementById('edit-name');
const editEmailInput = document.getElementById('edit-email');
const editPasswordInput = document.getElementById('edit-password');
const editProfilePicInput = document.getElementById('edit-profile-pic');
const logoutBtn = document.getElementById('logout-btn');

// Profile Data (Using localStorage for persistence)
let userProfile = JSON.parse(localStorage.getItem('userProfile')) || {
    name: 'user-name',
    email: 'abc@example.com',
    profilePic: 'default-profile.png'
};

// Update Profile Display
function updateProfileDisplay() {
    userNameEl.textContent = userProfile.name;
    userEmailEl.textContent = userProfile.email;
    profilePicEl.src = userProfile.profilePic;
}

// Toggle Edit Profile Form
editPicBtn.addEventListener('click', function () {
    editForm.style.display = 'block';
    editNameInput.value = userProfile.name;
    editEmailInput.value = userProfile.email;
    editPasswordInput.value = '';
    editProfilePicInput.value = ''; // Reset file input
});

// Save Profile Changes
saveProfileBtn.addEventListener('click', function () {
    const newName = editNameInput.value;
    const newEmail = editEmailInput.value;
    const newPassword = editPasswordInput.value;
    const newProfilePic = editProfilePicInput.files[0];

    if (newProfilePic) {
        const reader = new FileReader();
        reader.onload = function (e) {
            userProfile.profilePic = e.target.result; // Save base64 image
            updateProfile();
        };
        reader.readAsDataURL(newProfilePic);
    }

    if (!newProfilePic) {
        updateProfile();
    }

    function updateProfile() {
        userProfile.name = newName;
        userProfile.email = newEmail;

        if (newPassword) {
            userProfile.password = newPassword; // You would normally hash the password before storing
        }

        // Save the updated profile in localStorage
        localStorage.setItem('userProfile', JSON.stringify(userProfile));
        updateProfileDisplay();
        editForm.style.display = 'none'; // Hide edit form
    }
});

// Cancel Edit Profile
cancelEditBtn.addEventListener('click', function () {
    editForm.style.display = 'none'; // Hide edit form without saving
})

// Logout functionality
logoutBtn.addEventListener('click', function () {
    localStorage.removeItem('userProfile'); // Clear user profile from localStorage
    window.location.href="login.html"; // Reload page to reset the profile
    
});
document.getElementById("edit-form").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent the form from submitting and reloading the page
    
    // Here, you can validate the login details (username, password) if needed.
    // For now, we will just redirect to the home page directly.
    
    // Redirect to the home page (home.html)
    window.location.href = "login.html";
});
// Initialize the Profile Section
updateProfileDisplay();
