const loginBtn = document.querySelector(".login");
const signupBtn = document.querySelector("#singup");                                                               
const firstContainer = document.querySelector(".first-container");
const additionalContainer = document.querySelector(".additional-container");
const closeBtns = document.querySelectorAll(".close-btn");
const body = document.querySelector("body")

// Initially show first container, hide additional
additionalContainer.classList.add("hidden");

// Function to fade out one container and fade in another
function fadeSwitch(hideEl, showEl) {
  hideEl.classList.add("hidden");
  hideEl.classList.remove("visible");

  setTimeout(() => {
    hideEl.style.display = "none";
    showEl.style.display = "block";

    // Start fade in effect
    requestAnimationFrame(() => {
      showEl.classList.remove("hidden");
      showEl.classList.add("visible");
    });
  }, 600); // match transition time
}

// Show login form
loginBtn.addEventListener("click", () => {
  fadeSwitch(firstContainer, additionalContainer);
});

// Signup (you can later add separate logic)
signupBtn.addEventListener("click", () => {
  alert("Signup functionality coming soon!");
});

// Close buttons → return to main
closeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    fadeSwitch(additionalContainer, firstContainer);
  });
});

// ==== Show/Hide Password Feature ====
document.addEventListener("DOMContentLoaded", () => {
  const passwordInput = document.querySelector(".futuristic-input[type='password']");
  
  // create eye icon element dynamically
  const eyeIcon = document.createElement("i");
  eyeIcon.classList.add("ri-eye-line", "eye-icon");

  // place it inside the same input-group
  passwordInput.parentElement.appendChild(eyeIcon);

  // toggle password visibility
  eyeIcon.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      eyeIcon.classList.replace("ri-eye-line", "ri-eye-off-line");
    } else {
      passwordInput.type = "password";
      eyeIcon.classList.replace("ri-eye-off-line", "ri-eye-line");
    }
  });
});

 