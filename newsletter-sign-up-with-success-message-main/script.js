//check validity of input
const checkEmailValidity = () => {
let txt = document.querySelector(".mail");

// txt.addEventListener("input", () => {
    //ok
    if (txt.value.includes("@")) {
        document.getElementById("errormsg").style.display = "none";
        txt.classList.remove("error");
        return true;
    } 
    //error
    else {
        document.getElementById("errormsg").style.display = "inline-block";
        txt.classList.add("error");
        return false;
    }
// });
}

//handles the subscription button
document.getElementById("subscribe").addEventListener("click", () => {

    if (checkEmailValidity()){
        let email = document.querySelector(".mail").value;
        document.getElementById("success-card").style.display = "block";
        document.getElementById("first-card").style.display = "none";

        document.getElementById("customer-mail").textContent = email;
    }
});

//handles the dismiss button

document.getElementById("dismiss").addEventListener("click", () => {

    document.getElementById("first-card").style.display = "block";
    document.getElementById("success-card").style.display = "none";

    document.querySelector(".mail").value = "email@company.com";
});