const contactForm = document.querySelector(".contact__form");

if (contactForm) {
  const nameInput = contactForm.elements.namedItem("name");
  const phoneInput = contactForm.elements.namedItem("phone");
  const submissionNotice = contactForm.querySelector(".contact__notice");

  const validateName = () => {
    const name = nameInput.value.trim();
    const letters = name.match(/\p{L}/gu) || [];

    if (!name) {
      nameInput.setCustomValidity("");
    } else if (letters.length < 2) {
      nameInput.setCustomValidity("Enter at least two letters.");
    } else if (!/^\p{L}+(?:\s+\p{L}+)*$/u.test(name)) {
      nameInput.setCustomValidity("Use letters and spaces only.");
    } else {
      nameInput.setCustomValidity("");
    }
  };

  const validatePhone = () => {
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, "");

    if (!phone) {
      phoneInput.setCustomValidity("");
    } else if (!/^\+?[\d()\s-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      phoneInput.setCustomValidity("Enter a phone number with 7 to 15 digits.");
    } else {
      phoneInput.setCustomValidity("");
    }
  };

  nameInput.addEventListener("input", validateName);
  phoneInput.addEventListener("input", validatePhone);

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    validateName();
    validatePhone();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    submissionNotice.hidden = false;
  });
}
