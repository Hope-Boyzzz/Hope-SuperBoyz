document.addEventListener("DOMContentLoaded", function(){

const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

registerBtn.addEventListener("click", () => {
    container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
    container.classList.remove("active");
});

const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popup-message");
const closePopup = document.getElementById("closePopup");

function showPopup(message){
    popupMessage.textContent = message;
    popup.classList.add("show");
}

closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

document.getElementById("signUpForm").addEventListener("submit", function(e){
    e.preventDefault();
    let valid = true;

    const name = document.getElementById("suName");
    const email = document.getElementById("suEmail");
    const password = document.getElementById("suPassword");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    nameError.textContent="";
    emailError.textContent="";
    passwordError.textContent="";

    if(name.value.trim().length < 3){
        nameError.textContent="Name must be at least 3 characters";
        valid=false;
    }

    if(!emailPattern.test(email.value.trim())){
        emailError.textContent="Enter valid email";
        valid=false;
    }

    if(!passwordPattern.test(password.value.trim())){
        passwordError.textContent="Password must be 8+ chars, 1 uppercase, 1 number";
        valid=false;
    }

    if(valid){
        showPopup("Sign Up Done ✅");
    }
});

document.getElementById("signInForm").addEventListener("submit", function(e){
    e.preventDefault();
    let valid = true;

    const email = document.getElementById("siEmail");
    const password = document.getElementById("siPassword");

    const emailError = document.getElementById("signInEmailError");
    const passwordError = document.getElementById("signInPasswordError");

    emailError.textContent="";
    passwordError.textContent="";

    if(!emailPattern.test(email.value.trim())){
        emailError.textContent="Enter valid email";
        valid=false;
    }

    if(password.value.trim()===""){
        passwordError.textContent="Password cannot be empty";
        valid=false;
    }

    if(valid){
        showPopup("Sign In Done ✅");
    }
});

});