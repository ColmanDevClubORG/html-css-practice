
//handles the subscription button
document.getElementById("subscribe").addEventListener("click", () => {

    let email = document.querySelector(".mail").value;
    document.getElementById("success-card").style.display = "block";
    document.getElementById("first-card").style.display = "none";

    document.getElementById("customer-mail").textContent = email;
});

//handles the dismiss button

document.getElementById("dismiss").addEventListener("click", () => {

    document.getElementById("first-card").style.display = "block";
    document.getElementById("success-card").style.display = "none";

    document.querySelector(".mail").value = "email@company.com";
});