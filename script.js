// Get HTML Elements
const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const message = document.getElementById("message");

// Check Password
password.addEventListener("input", function () {
  let value = password.value;
  let strength = 0;

  // Check password length
  if (value.length >= 8) {
    strength++;
  }

  // Check uppercase letters
  if (value.match(/[A-Z]/)) {
    strength++;
  }

  // Check lowercase letters
  if (value.match(/[a-z]/)) {
    strength++;
  }

  // Check numbers
  if (value.match(/[0-9]/)) {
    strength++;
  }

  // Check special characters
  if (value.match(/[^A-Za-z0-9]/)) {
    strength++;
  }

  // Empty Password
  if (value.length === 0) {
    strengthBar.style.width = "0%";
    strengthBar.style.backgroundColor = "";
    strengthText.textContent = "Enter a password";
    strengthText.style.color = "gray";
    message.textContent = "Password strength will appear here.";
  }

  // Weak Password
  else if (strength <= 2) {
    strengthBar.style.width = "33%";
    strengthBar.style.backgroundColor = "red";
    strengthText.textContent = "Weak Password";
    strengthText.style.color = "red";
    message.textContent = "Please create a stronger password.";
  }

  // Medium Password
  else if (strength <= 4) {
    strengthBar.style.width = "66%";
    strengthBar.style.backgroundColor = "orange";
    strengthText.textContent = "Medium Password";
    strengthText.style.color = "orange";
    message.textContent = "Your password is getting stronger.";
  }

  // Strong Password
  else {
    strengthBar.style.width = "100%";
    strengthBar.style.backgroundColor = "green";
    strengthText.textContent = "Strong Password";
    strengthText.style.color = "green";
    message.textContent = "Excellent! Your password is strong.";
  }
});
