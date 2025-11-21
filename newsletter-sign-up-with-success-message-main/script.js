const mainContainer = document.querySelector(".main-container");
const successState = document.querySelector(".success-state");
const subscribeBtn = document.querySelector(".subscribe-button");
const dismissBtn = document.querySelector(".dismiss-button");
const emailInpt = document.querySelector(".email-input");
const emailErrorMessage = document.querySelector(".email-error-message");
const starColumn1 = document.querySelector("#star-column-1");
const starsColumn1 = starColumn1.querySelectorAll(".child");
const starColumn2 = document.querySelector("#star-column-2");
const starsColumn2 = starColumn2.querySelectorAll(".child");
const starColumn3 = document.querySelector("#star-column-3");
const starsColumn3 = starColumn3.querySelectorAll(".child");

function validateEmail() {
    let inputMail = emailInpt.value;
    const regex = new RegExp("^\\S+@\\S+\\.\\S+$");
    if (regex.test(inputMail)) {
        mainContainer.style.display = "none";
        successState.style.display = "flex";
        emailErrorMessage.style.display = "none";
        emailInpt.style.color = "black";
        emailInpt.style.borderColor = "black";
        emailInpt.style.backgroundColor = "wheat";
    }
    else {
        emailErrorMessage.style.display = "inline";
        emailInpt.style.color = "hsl(4, 100%, 67%)";
        emailInpt.style.borderColor = "hsl(4, 100%, 67%)";
        emailInpt.style.backgroundColor = "hsla(4, 66%, 91%, 1.00)";
    }
};

emailInpt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        validateEmail();
    }
});
subscribeBtn.addEventListener("click", validateEmail);



subscribeBtn.addEventListener("mouseover", () => {
    subscribeBtn.style.backgroundImage = "linear-gradient(to right, hsla(313, 97%, 38%, 1.00), hsla(334, 85%, 26%, 1.00), hsla(313, 97%, 38%, 1.00))";
});

subscribeBtn.addEventListener("mouseleave", () => {
    subscribeBtn.style.backgroundImage = "linear-gradient(to right, hsl(4, 100%, 67%), hsl(46, 91%, 54%), hsl(4, 100%, 67%))";
});

dismissBtn.addEventListener("click", () => {
    successState.style.display = "none";
    mainContainer.style.display = "flex";
});

dismissBtn.addEventListener("mouseover", () => {
    dismissBtn.style.backgroundImage = "linear-gradient(to right, hsla(313, 97%, 38%, 1.00), hsla(334, 85%, 26%, 1.00), hsla(313, 97%, 38%, 1.00))";
});

dismissBtn.addEventListener("mouseleave", () => {
    dismissBtn.style.backgroundImage = "linear-gradient(to right, hsl(4, 100%, 67%), hsl(46, 91%, 54%), hsl(4, 100%, 67%))";
});
