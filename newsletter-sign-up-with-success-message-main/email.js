const emailInput = document.getElementById("email");

emailInput.addEventListener("input", function () {
    const email = emailInput.value;
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailInput.style.borderColor = "#ccc";
        emailInput.style.backgroundColor = "white";
        return;
    }

    if (pattern.test(email)) {
        emailInput.style.borderColor = "green";
        emailInput.style.backgroundColor = "#e6ffe6"; 
    } else {
        emailInput.style.borderColor = "red";
        emailInput.style.backgroundColor = "#ffe6e6"; 
    }
});

emailInput.addEventListener("blur", function () {
    if (emailInput.value.trim() === "") {
        emailInput.style.borderColor = "#ccc";
        emailInput.style.backgroundColor = "white";
    }
});