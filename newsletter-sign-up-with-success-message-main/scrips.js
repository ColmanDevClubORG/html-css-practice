document.addEventListener("DOMContentLoaded", function() {
    const emailInput = document.getElementById("email");
    const button = document.getElementById("buttonSub");
    const errorMsg = document.getElementById("errorMsg");

    function isValidEmail(email) {
        const regex = /^[a-zA-Z]{1,15}@[a-zA-Z]{1,15}\.com$/;
        return regex.test(email);
    }

    button.addEventListener("click", function() {
        console.log("Button clicked!");
        const emailValue = emailInput.value.trim();
        console.log("Email" ,emailValue);

        // שדה ריק
        if (emailValue === "") {
            errorMsg.textContent = "You Need To Enter An EMAIL first";
            errorMsg.style.visibility = "visible";
            emailInput.style.border = "2px solid red";
            return;
        }

        // פורמט לא תקין
        if (!isValidEmail(emailValue)) {
            errorMsg.textContent = "Wrong Mail Format";
            errorMsg.style.visibility = "visible";
            emailInput.style.border = "2px solid red";
            return;
        }

        // הצלחה
        errorMsg.style.visibility = "hidden";
        emailInput.style.border = "2px solid green";

        // מעבר לעמוד אחר
        window.location.href = "success.html";
    });
});
