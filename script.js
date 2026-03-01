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

// ================================
// AUTH STORAGE FUNCTIONS
// ================================
function getUsers(){
return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users){
localStorage.setItem("users", JSON.stringify(users));
}

// ================================
// VALIDATION PATTERNS
// ================================
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

// ================================
// SIGN UP (STRICT)
// ================================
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

const trimmedName = name.value.trim();
const trimmedEmail = email.value.trim();
const trimmedPassword = password.value.trim();

if(trimmedName.length < 3){
    nameError.textContent="Name must be at least 3 characters";
    valid=false;
}

if(!emailPattern.test(trimmedEmail)){
    emailError.textContent="Enter valid email";
    valid=false;
}

if(!passwordPattern.test(trimmedPassword)){
    passwordError.textContent="Password must be 8+ chars, 1 uppercase, 1 number";
    valid=false;
}

if(!valid) return;

const users = getUsers();

// Prevent duplicate email
const existingUser = users.find(user => user.email === trimmedEmail);

if(existingUser){
    emailError.textContent = "Email already registered! Redirecting to Sign In...";

    setTimeout(() => {
        container.classList.remove("active");
        document.getElementById("siEmail").value = trimmedEmail;
        document.getElementById("siPassword").focus();
    }, 1200);

    return;
}

// Save to localStorage (your original system)
users.push({
    name: trimmedName,
    email: trimmedEmail,
    password: trimmedPassword
});

saveUsers(users);

// ================================
// NEW: SEND DATA TO MONGODB
// ================================
fetch("/register", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: trimmedName,
        email: trimmedEmail,
        password: trimmedPassword
    })
})
.then(res => res.json())
.then(data => {
    console.log("Saved to MongoDB:", data);
})
.catch(err => {
    console.error("MongoDB error:", err);
});

showPopup("Account created successfully ✅");

document.getElementById("signUpForm").reset();

});

// ================================
// SIGN IN (STRICT)
// ================================
document.getElementById("signInForm").addEventListener("submit", function(e){
e.preventDefault();
let valid = true;

const email = document.getElementById("siEmail");
const password = document.getElementById("siPassword");

const emailError = document.getElementById("signInEmailError");
const passwordError = document.getElementById("signInPasswordError");

emailError.textContent="";
passwordError.textContent="";

const trimmedEmail = email.value.trim();
const trimmedPassword = password.value.trim();

if(!emailPattern.test(trimmedEmail)){
    emailError.textContent="Enter valid email";
    valid=false;
}

if(trimmedPassword === ""){
    passwordError.textContent="Password cannot be empty";
    valid=false;
}

if(!valid) return;

const users = getUsers();

const validUser = users.find(
    user => user.email === trimmedEmail && user.password === trimmedPassword
);

if(!validUser){
    passwordError.textContent="Invalid email or password";
    return;
}

showPopup("Welcome back, " + validUser.name + " 🎉");

document.getElementById("signInForm").reset();

});

});