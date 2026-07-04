document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const toast = document.getElementById("toast");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const dob = document.getElementById("birthdate").value.trim();
    const password = document.getElementById("password").value;
    const agreement = form.agreement.checked;

    if (name.length < 3) {
      alert("Name must be at least 3 characters.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!gender) {
      alert("Please select a gender.");
      return;
    }

    const dobParts = dob.split("/");
    if (
      dobParts.length !== 3 ||
      isNaN(dobParts[0]) ||
      isNaN(dobParts[1]) ||
      isNaN(dobParts[2])
    ) {
      alert("Date of Birth must be in DD/MM/YYYY format.");
      return;
    }

    const day = parseInt(dobParts[0]);
    const month = parseInt(dobParts[1]);
    const year = parseInt(dobParts[2]);

    if (
      day < 1 || day > 31 ||
      month < 1 || month > 12 ||
      year < 1900 || year > new Date().getFullYear()
    ) {
      alert("Invalid Date of Birth.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (!agreement) {
      alert("You must agree to the terms and conditions.");
      return;
    }

    showToast("New Member Registered!");
    form.reset();
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
});
