document.addEventListener('DOMContentLoaded', function () {
  let currentStep = 1;
  const totalSteps = 11;

  const progressSteps = document.querySelectorAll('.progress-steps .step');
  const progressText = document.querySelector('.progress-container p');

  function updateProgress() {
    const progressBar = document.querySelector('.progress-steps');
    const percent = Math.round(((currentStep - 1) / totalSteps) * 100);

    // percentage text
    progressText.textContent = `${percent}% Completed`;

    // Set idth of the progress bar element
    progressBar.style.width = `${percent}%`;
  }

  function transitionToStep(newStep) {
    if (newStep < 1 || newStep > totalSteps) return;

    const currentSection = document.querySelector(`.step-section[data-step="${currentStep}"]`);
    const newSection = document.querySelector(`.step-section[data-step="${newStep}"]`);

    if (!currentSection || !newSection) return;

    currentSection.classList.add('fade-out');

    setTimeout(() => {
      currentSection.classList.add('d-none');
      currentSection.classList.remove('active', 'fade-out');

      newSection.classList.remove('d-none');
      newSection.classList.add('active', 'fade-in');

      currentStep = newStep;
      updateProgress();
      checkStepCompletion();

      setTimeout(() => {
        newSection.classList.remove('fade-in');
      }, 500);
    }, 500);
  }

  function nextStep() {
    if (currentStep < totalSteps) {
      transitionToStep(currentStep + 1);
    } else {
      autoSubmit();
    }
  }

  function prevStep() {
    if (currentStep > 1) {
      transitionToStep(currentStep - 1);
    }
  }

  function autoSubmit() {
    setTimeout(() => {
      window.location.href = 'thank-you.html';
    }, 500);
  }

  // if step have .card and adding active class onclick then auto continue
  document.querySelectorAll('.icon-card-wrapper').forEach(wrapper => {
    wrapper.addEventListener('click', function () {
      const section = wrapper.closest('.step-section');

      section.querySelectorAll('.icon-card-wrapper .card').forEach(card => {
        card.classList.remove('active');
      });

      const clickedCard = wrapper.querySelector('.card');
      clickedCard.classList.add('active');

      setTimeout(() => {
        if (currentStep === totalSteps) {
          autoSubmit();
        } else {
          nextStep();
        }
      }, 300);
    });
  });

  // inputs/selects are filled before  active Continue btn
  window.checkStepCompletion = function () {
    const section = document.querySelector(`.step-section[data-step="${currentStep}"]`);
    if (!section) return;

    // Define required field IDs for each step
    const requiredFieldsPerStep = {
      8: ['businessName'], // Example: for step 1, only these are required
      9: ['industryInput'],
      10: ['firstName', 'lastName'],
      11: ['emailAddress', 'mobileNumber'],
      // Add other steps as needed
    };

    const requiredIds = requiredFieldsPerStep[currentStep] || [];
    const continueBtn = section.querySelector('.continue-btn');

    if (!continueBtn) return;

    let allFilled = true;
    requiredIds.forEach(id => {
      const input = section.querySelector(`#${id}`);
      if (!input) {
        allFilled = false;
      } else if ((input.tagName === 'INPUT' || input.tagName === 'TEXTAREA')) {
        const val = input.value.trim();
        if (val === '') {
          allFilled = false;
        }

        // Special validation for mobileNumber (US format: (123) 456-7890)
        if (id === 'mobileNumber') {
          const usPhoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
          if (!usPhoneRegex.test(val)) {
            allFilled = false;
          }
        }
      }
      else if (input.tagName === 'SELECT' && input.selectedIndex === 0) {
        allFilled = false;
      }
    });

    if (allFilled) {
      continueBtn.classList.remove('disabled');
    } else {
      continueBtn.classList.add('disabled');
    }
  };


  // Select input changes
  document.querySelectorAll('.step-section input, .step-section select').forEach(input => {
    input.addEventListener('input', checkStepCompletion);
    if (input.tagName === 'SELECT') {
      input.addEventListener('change', checkStepCompletion);
    }
  });

  // Continue button
  document.querySelectorAll('.continue-btn').forEach(button => {
    button.addEventListener('click', function () {
      if (!button.classList.contains('disabled')) {
        nextStep();
      }
    });
  });

  // Go to prev step
  document.querySelectorAll('.go-back-btn').forEach(button => {
    button.addEventListener('click', function () {
      prevStep();
    });
  });

  // First Step is Visible on Page Load, without Progress
  function showFirstStep() {
    const firstStep = document.querySelector(`.step-section[data-step="1"]`);
    if (firstStep) {
      firstStep.classList.remove('d-none');
      firstStep.classList.add('active');
    }
    progressText.textContent = `0% Completed`; // Ensure 0% on load
    checkStepCompletion();
  }

  showFirstStep();
});


document.addEventListener('DOMContentLoaded', function () {
  const mobileInput = document.getElementById('mobileNumber');

  if (mobileInput) {
    mobileInput.addEventListener('input', function (e) {
      let input = mobileInput.value;
      input = input.replace(/\D/g, ''); // Remove non-digit characters

      if (input.length > 0) {
        input = '(' + input;
      }
      if (input.length > 4) {
        input = input.slice(0, 4) + ') ' + input.slice(4);
      }
      if (input.length > 9) {
        input = input.slice(0, 9) + '-' + input.slice(9, 13);
      }

      mobileInput.value = input.slice(0, 14); // Limit max length to match (123) 456-7890
    });
  }
});


const industryOptions = [
  "Accomodation and Food Services",
  "Administration and Business Support",
  "Arts and Entertainment and Recreation",
  "Business Franchises",
  "Consumer Goods and Services",
  "Finance Services and Insurance",
  "Health and Beauty",
  "Online Retail",
  "Retail Trade",
  "Wholesale Trade",
  "Restaurant/Food Service",
  "Construction",
  "Industrial and Manufacturing",
  "Healthcare & Medical",
  "Information and Technology",
  "Transportation/Logistics",
  "Real Estate",
  "Professional Services",
  "Automotive Sales and Repair",
  "Education Services",
  "Hospitality",
  "Agriculture & Environmental",
  "Other"
];

const triggerInput = document.getElementById("industryInput");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const dropdown = document.getElementById("industryDropdown");

let selectedValue = "";

function renderDropdown(filter = "") {
  dropdown.innerHTML = "";

  const filtered = industryOptions.filter(item =>
    item.toLowerCase().includes(filter.toLowerCase())
  );

  if (filtered.length === 0) {
    const noResult = document.createElement("div");
    noResult.className = "no-result";
    noResult.textContent = "No results found";
    dropdown.appendChild(noResult);
  } else {
    filtered.forEach(item => {
      const div = document.createElement("div");
      div.className = "dropdown-item";
      div.textContent = item;
      div.onclick = () => {
        triggerInput.value = item;
        selectedValue = item;
        triggerInput.readOnly = true;
        searchBox.style.display = "none";
        checkStepCompletion(); // If you have this function
      };
      dropdown.appendChild(div);
    });
  }
}

// Show search box on input click
triggerInput.addEventListener("click", () => {
  searchBox.style.display = "block";
  searchInput.value = "";
  renderDropdown();
  setTimeout(() => searchInput.focus(), 0);
});

// Filter on typing in search input
searchInput.addEventListener("input", (e) => {
  renderDropdown(e.target.value);
});

// Hide everything on outside click
document.addEventListener("click", (e) => {
  const container = document.getElementById("industrySelectBox");
  if (!container.contains(e.target)) {
    searchBox.style.display = "none";
    triggerInput.readOnly = true;

    // Revert if nothing selected
    triggerInput.value = selectedValue || "";
    triggerInput.placeholder = selectedValue || "Please select an industry";

    checkStepCompletion();
  }
});

