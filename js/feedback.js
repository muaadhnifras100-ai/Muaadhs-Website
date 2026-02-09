document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("feedbackForm");
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const msgInput = document.getElementById("msgInput");

  const nameErr = document.getElementById("nameErr");
  const emailErr = document.getElementById("emailErr");
  const msgErr = document.getElementById("msgErr");

  const successMsg = document.getElementById("successMsg");

  const KEY = "readifyFeedback";

  if (!form) return;

  function clearErrors() {
    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";
    successMsg.textContent = "";
  }

  function validEmail(email) {
    return email.includes("@") && email.includes(".");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop refresh

    clearErrors();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = msgInput.value.trim();

    let ok = true;

    if (name === "") {
      nameErr.textContent = "Enter your name.";
      ok = false;
    }

    if (email === "") {
      emailErr.textContent = "Enter your email.";
      ok = false;
    } else if (!validEmail(email)) {
      emailErr.textContent = "Invalid email.";
      ok = false;
    }

    if (message === "") {
      msgErr.textContent = "Enter your message.";
      ok = false;
    }

    if (!ok) return;

    const feedback = {
      name: name,
      email: email,
      message: message,
      date: new Date().toLocaleString()
    };

    const old = localStorage.getItem(KEY);
    const list = old ? JSON.parse(old) : [];

    list.push(feedback);
    localStorage.setItem(KEY, JSON.stringify(list));

    successMsg.textContent = "Feedback saved successfully!";
    form.reset();
  });

});
// FAQ accordion (toggle answers)
const faqButtons = document.querySelectorAll(".faq-q");
faqButtons.forEach((btn) => {
  const answer = btn.nextElementSibling;

  btn.setAttribute("aria-expanded", "false");
  if (answer && answer.classList.contains("faq-a")) {
    answer.style.display = "none";
  }

  btn.addEventListener("click", () => {
    if (!answer || !answer.classList.contains("faq-a")) return;

    const isOpen = answer.style.display === "block";

    // close all
    faqButtons.forEach((b) => {
      const a = b.nextElementSibling;
      b.setAttribute("aria-expanded", "false");
      if (a && a.classList && a.classList.contains("faq-a")) a.style.display = "none";
    });

    // open current (toggle)
    if (!isOpen) {
      answer.style.display = "block";
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

