function generatePassword() {
  const length = document.getElementById("length").value;
  const includeUpper = document.getElementById("uppercase").checked;
  const includeNumbers = document.getElementById("numbers").checked;
  const includeSymbols = document.getElementById("symbols").checked;

  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+";

  let characters = lower;

  if (includeUpper) characters += upper;
  if (includeNumbers) characters += numbers;
  if (includeSymbols) characters += symbols;

  let password = "";

  for (let i = 0; i < length; i++) {
    password += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  document.getElementById("password").value = password;
  checkStrength(password);
}

function copyPassword() {
  const passField = document.getElementById("password");
  passField.select();
  document.execCommand("copy");
  alert("Password copied!");
}

function checkStrength(password) {
  let strengthText = "Weak";
  let strengthColor = "red";

  if (password.length >= 12) {
    strengthText = "Strong";
    strengthColor = "lightgreen";
  } else if (password.length >= 8) {
    strengthText = "Medium";
    strengthColor = "orange";
  }

  const strengthEl = document.getElementById("strength");
  strengthEl.innerText = "Strength: " + strengthText;
  strengthEl.style.color = strengthColor;
}
