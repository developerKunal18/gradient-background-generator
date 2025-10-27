const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const gradient = document.getElementById("gradient");
const cssCode = document.getElementById("css-code");
const randomBtn = document.getElementById("random-btn");
const copyBtn = document.getElementById("copy-btn");

// Function to set the gradient background
function setGradient() {
  const gradientValue = `linear-gradient(to right, ${color1.value}, ${color2.value})`;
  document.body.style.background = gradientValue;
  gradient.style.background = gradientValue;
  cssCode.textContent = `background: ${gradientValue};`;
}

// Function to generate a random hex color
function randomColor() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return `#${hex.padStart(6, "0")}`;
}

// Function to apply random colors
function setRandomGradient() {
  color1.value = randomColor();
  color2.value = randomColor();
  setGradient();
}

// Copy CSS code to clipboard
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(cssCode.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy CSS"), 2000);
});

// Event listeners
color1.addEventListener("input", setGradient);
color2.addEventListener("input", setGradient);
randomBtn.addEventListener("click", setRandomGradient);

// Initialize
setGradient();
