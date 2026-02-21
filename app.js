let buttn = document.querySelector(".submit-btn");

let wrongout = document.querySelector("#email");

wrongout.addEventListener("input", function() {
    let email = wrongout.value;
    let wrong = document.getElementById("wrong");
    if (email.includes("@") && email.includes(".") && email.indexOf("@") < email.lastIndexOf(".")) {
        wrong.textContent = "";
    } else {
        wrong.textContent ="Valid email required";
    }
});

buttn.addEventListener("click", function(event) {
    event.preventDefault();
    let email = wrongout.value;
    let wrong = document.getElementById("wrong");
    if(email.includes('@') && email.includes('.') && email.indexOf('@') < email.lastIndexOf('.')) {
        window.location.href = "success.html";
    } else {
        wrong.textContent = "Valid email required";
    }
});
