document.addEventListener("DOMContentLoaded", function() {

  // Language data
  const languageData = {
    en: {
      settingsTitle: "Settings",
      profileTitle: "Profile",
      goToProfile: "Go to Profile",
      themeTitle: "Theme",
      themeLabel: "Select Theme:",
      languageTitle: "Language",
      languageLabel: "Select Language:",
      currencyTitle: "Currency",
      currencyLabel: "Select Currency:",
      addAccountTitle: "Add Another Account",
      privacyTitle: "Privacy & Security",
      resetSettings: "Reset Settings",
      saveSettings: "Save Settings",
      signOut: "Sign Out"
    },
    es: {
      settingsTitle: "Configuraciones",
      profileTitle: "Perfil",
      goToProfile: "Ir al Perfil",
      themeTitle: "Tema",
      themeLabel: "Seleccionar Tema:",
      languageTitle: "Idioma",
      languageLabel: "Seleccionar Idioma:",
      currencyTitle: "Moneda",
      currencyLabel: "Seleccionar Moneda:",
      addAccountTitle: "Agregar Otra Cuenta",
      privacyTitle: "Privacidad y Seguridad",
      resetSettings: "Restablecer Configuración",
      saveSettings: "Guardar Configuración",
      signOut: "Cerrar Sesión"
    },
    ta: {
      settingsTitle: "அமைப்புகள்",
      profileTitle: "சுயவிவரம்",
      goToProfile: "சுயவிவரத்திற்கு செல்லவும்",
      themeTitle: "தயாரிப்பு",
      themeLabel: "தயாரிப்பு தேர்ந்தெடுக்கவும்:",
      languageTitle: "மொழி",
      languageLabel: "மொழி தேர்ந்தெடுக்கவும்:",
      currencyTitle: "நாணய",
      currencyLabel: "நாணயம் தேர்ந்தெடுக்கவும்:",
      addAccountTitle: "மற்றொரு கணக்கை சேர்க்கவும்",
      privacyTitle: "தனியுரிமை & பாதுகாப்பு",
      resetSettings: "அமைப்புகளை மீட்டமை",
      saveSettings: "அமைப்புகளை சேமிக்கவும்",
      signOut: "வெளியேறு"
    }
  };

  const themeSelector = document.getElementById("theme-selector");
  const languageSelector = document.getElementById("language-selector");
  const currencySelector = document.getElementById("currency-selector");
  const signOutButton = document.getElementById("signout");

  // Apply theme change
  themeSelector.addEventListener("change", function() {
    if (this.value === "dark") {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  });

  // Apply language change
  languageSelector.addEventListener("change", function() {
    const selectedLang = this.value;
    const texts = languageData[selectedLang];

    // Update texts based on selected language
    document.getElementById("settings-title").innerText = texts.settingsTitle;
    document.getElementById("profile-title").innerText = texts.profileTitle;
    document.getElementById("go-to-profile").innerText = texts.goToProfile;
    document.getElementById("theme-title").innerText = texts.themeTitle;
    document.getElementById("theme-label").innerText = texts.themeLabel;
    document.getElementById("language-title").innerText = texts.languageTitle;
    document.getElementById("language-label").innerText = texts.languageLabel;
    document.getElementById("currency-title").innerText = texts.currencyTitle;
    document.getElementById("currency-label").innerText = texts.currencyLabel;
    document.getElementById("add-account-title").innerText = texts.addAccountTitle;
    document.getElementById("privacy").innerText = texts.privacyTitle;
    document.getElementById("reset-settings").innerText = texts.resetSettings;
    document.getElementById("save-settings").innerText = texts.saveSettings;
    document.getElementById("signout").innerText = texts.signOut;
  });
  document.getElementById("add-account").addEventListener("click", function() {
    window.location.href = "login.html"; // Redirect to privacy page
  });

  // Redirect to Privacy page
  document.getElementById("privacy").addEventListener("click", function() {
    window.location.href = "privacy.html"; // Redirect to privacy page
  });

  // Sign out (redirect to login page)
  signOutButton.addEventListener("click", function() {
    window.location.href = "login.html"; // Redirect to login page
  });

  // Currency change logic
  currencySelector.addEventListener("change", function() {
    const selectedCurrency = this.value;
    console.log("Selected Currency: " + selectedCurrency); // Here, you can add more logic to display the selected currency in the app.
  });
  document.getElementById("save-settings").addEventListener("click", function() {
    alert("Your settings have been saved"); // Redirect to privacy page
  });

  // Initialize default settings
  if (themeSelector.value === "dark") {
    document.body.classList.add("dark-mode");
  }
});
const themeSelector = document.getElementById('theme-selector');
const languageSelector = document.getElementById('language-selector');
const currencySelector = document.getElementById('currency-selector');

// Get the "Reset Settings" button
const resetButton = document.getElementById('reset-settings');

// Default values to reset the settings to
const defaultSettings = {
  theme: 'light',
  language: 'en',
  currency: 'USD'
};

// Function to reset settings to default values
function resetSettings() {
  themeSelector.value = defaultSettings.theme;        // Reset theme to light
  languageSelector.value = defaultSettings.language;  // Reset language to English
  currencySelector.value = defaultSettings.currency;  // Reset currency to USD
  
  // Optionally, you could also reset the profile details or other settings here if needed
  document.getElementById('profile-pic').src = 'default-profile.png';  // Reset profile picture to default
  document.getElementById('username').textContent = 'Username';  // Reset username
  document.getElementById('about').textContent = 'About me: Lorem ipsum dolor sit amet, consectetur adipiscing elit.';  // Reset about text
}

// Attach the resetSettings function to the Reset Settings button
resetButton.addEventListener('click', resetSettings);