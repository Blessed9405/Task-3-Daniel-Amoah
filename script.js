// Script for password generator

// DOM targets
const lengthSlider = document.getElementById("password-length");
const lengthValueText = document.getElementById("length-val");
const includeUpper = document.getElementById("include-uppercase");
const includeLower = document.getElementById("include-lowercase");
const includeNumbers = document.getElementById("include-numbers");
const includeSymbols = document.getElementById("include-symbols");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const passwordDisplay = document.getElementById("password-display");
const outputWrapper = document.getElementById("output-wrapper");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const toast = document.getElementById("toast-alert");

// Character sets
const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const NUMBER_CHARS = "0123456789";
const SYMBOL_CHARS = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// Length slider handler
lengthSlider.addEventListener("input", (event) => {
  lengthValueText.textContent = event.target.value;
});

// Strength and generation logic
function calculateStrength(length, poolSize, onlyLettersSelected) {
  if (poolSize === 0 || length === 0) {
    return { width: "0%", color: "transparent", text: "Strength: None" };
  }

  // Entropy formula: E = L * log2(R)
  const entropy = length * Math.log2(poolSize);

  // Cap strength when only letters selected
  if (onlyLettersSelected) {
    if (entropy < 40) {
      return {
        width: "33.3%",
        color: "var(--strength-weak)",
        text: "Strength: Weak",
      };
    } else {
      return {
        width: "66.6%",
        color: "var(--strength-moderate)",
        text: "Strength: Moderate (Letters Only)",
      };
    }
  }

  // Normal strength evaluation
  if (entropy < 40) {
    return {
      width: "33.3%",
      color: "var(--strength-weak)",
      text: "Strength: Weak",
    };
  } else if (entropy < 60) {
    return {
      width: "66.6%",
      color: "var(--strength-moderate)",
      text: "Strength: Moderate",
    };
  } else {
    return {
      width: "100%",
      color: "var(--strength-strong)",
      text: "Strength: Strong",
    };
  }
}

function generatePassword() {
  const length = parseInt(lengthSlider.value);
  let characterPool = "";

  const lettersSelected = includeUpper.checked || includeLower.checked;
  const numbersOrSymbolsSelected =
    includeNumbers.checked || includeSymbols.checked;
  const onlyLettersSelected = lettersSelected && !numbersOrSymbolsSelected;

  if (includeUpper.checked) characterPool += UPPERCASE_CHARS;
  if (includeLower.checked) characterPool += LOWERCASE_CHARS;
  if (includeNumbers.checked) characterPool += NUMBER_CHARS;
  if (includeSymbols.checked) characterPool += SYMBOL_CHARS;

  // If no options selected
  if (characterPool === "") {
    passwordDisplay.textContent = "Select at least 1 option!";
    passwordDisplay.classList.add("placeholder");
    const metrics = calculateStrength(0, 0, false);
    strengthBar.style.width = metrics.width;
    strengthBar.style.backgroundColor = metrics.color;
    strengthText.textContent = metrics.text;
    return;
  }

  let generatedPassword = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characterPool.length);
    generatedPassword += characterPool[randomIndex];
  }

  // Show result
  passwordDisplay.textContent = generatedPassword;
  passwordDisplay.classList.remove("placeholder");
  // Update strength display
  const metrics = calculateStrength(
    length,
    characterPool.length,
    onlyLettersSelected,
  );
  strengthBar.style.width = metrics.width;
  strengthBar.style.backgroundColor = metrics.color;
  strengthText.textContent = metrics.text;

  // Flash output
  outputWrapper.classList.add("is-active-flash");
  setTimeout(() => outputWrapper.classList.remove("is-active-flash"), 200);
}

// Clipboard copy
function copyToClipboard() {
  const passwordText = passwordDisplay.textContent;
  if (
    passwordDisplay.classList.contains("placeholder") ||
    passwordText === "Select at least 1 option!"
  ) {
    return;
  }

  navigator.clipboard
    .writeText(passwordText)
    .then(() => {
      toast.classList.add("is-visible");
      setTimeout(() => toast.classList.remove("is-visible"), 2000);
    })
    .catch((err) => {
      console.error("Clipboard action tracking failed: ", err);
    });
}

// Event listeners
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyToClipboard);
