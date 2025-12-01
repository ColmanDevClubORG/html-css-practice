const emailPattern = document.getElementById("email");
const CCC = "#ccc"
const WHITE = "white"

emailPattern.addEventListener("input", function () {
    const email = emailPattern.value;
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailPattern.style.borderColor = "CCC";
        emailPattern.style.backgroundColor = "WHITE";
        return;
    }

    if (pattern.test(email)) {
        emailPattern.style.borderColor = "green";
        emailPattern.style.backgroundColor = "#e6ffe6"; 
    } else {
        emailPattern.style.borderColor = "red";
        emailPattern.style.backgroundColor = "#ffe6e6"; 
    }
});

emailPattern.addEventListener("blur", function () {
    if (emailPattern.value.trim() === "") {
        emailPattern.style.borderColor = "CCC";
        emailPattern.style.backgroundColor = "WHITE";
    }
});