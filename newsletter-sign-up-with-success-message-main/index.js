const input = document.getElementById("emailInput");
const error = document.getElementById("errorMsg");
const btn = document.getElementById("subscribeBtn");
const formCard = document.querySelector("#formCard");
const successCard = document.querySelector("#successCard");

input.addEventListener("input", function () {
  const email = input.value;

  if (!email.includes("@")) {
    btn.classList.remove("valid");
    return;
  }

  const [, domain] = email.split("@");

  if (domain === "gmail.com" || domain === "colman.com") {
    btn.classList.add("valid");
  } else {
    btn.classList.remove("valid");
  }
});

btn.onclick = function () {
  const email = input.value;

  if (!email.includes("@")) {
    error.style.display = "block";
    return;
  }

  const parts = email.split("@");
  const domain = parts[1];

  if (domain !== "gmail.com" && domain !== "colman.com") {
    error.style.display = "block";
    return;
  }

  error.style.display = "none";
  formCard.style.display = "none";
  successCard.style.display = "flex";
};

const dismissBtn = document.getElementById("dismissBtn");

dismissBtn.onclick = function () {
  successCard.style.display = "none";
  formCard.style.display = "flex";
};
