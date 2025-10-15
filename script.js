const formSteps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".nextBtn");
const prevBtns = document.querySelectorAll(".prevBtn");
const signupForm = document.getElementById("signupForm");
let currentStep = 0;

function showStep(step) {
  formSteps.forEach((div, idx) => {
    div.classList.toggle("active", idx === step);
  });
}

// Next button logic with required validation
nextBtns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    let valid = true;
    const inputs = formSteps[currentStep].querySelectorAll("input, select");
    inputs.forEach(input => {
      if (input.hasAttribute("required") && !input.value.trim()) {
        input.style.borderColor = "red";
        valid = false;
      } else {
        input.style.borderColor = "#181922";
      }
    });
    if (valid) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

// Previous button logic
prevBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

// Submit handler
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Signup Complete!\nThank you for registering.");
  signupForm.reset();
  currentStep = 0;
  showStep(currentStep);
});

// Start with first step
showStep(currentStep);
