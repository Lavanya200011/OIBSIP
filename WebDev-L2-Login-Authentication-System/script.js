
// Password hashing
async function hashPassword(password) {
    var data = new TextEncoder().encode(password);
    var hash = await crypto.subtle.digest("SHA-256", data);
    var bytes = new Uint8Array(hash);

    var result = "";

    for (var i = 0; i < bytes.length; i++) {
        result += bytes[i].toString(16).padStart(2, "0");
    }

    return result;
}


// Registration

var registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        var email = document.getElementById("email").value.trim().toLowerCase();
        var password = document.getElementById("password").value;
        var message = document.getElementById("message");

        if (email == "" || password.trim() == "") {
            message.innerText = "Please fill all fields";
            return;
        }

        if (password.length < 8) {
            message.innerText = "Password must have at least 8 characters";
            return;
        }

        if (!/[0-9]/.test(password)) {
            message.innerText = "Password must contain at least one number";
            return;
        }

        if (localStorage.getItem("user_" + email)) {
            message.innerText = "User already exists";
            return;
        }

        var hashedPassword = await hashPassword(password);

        localStorage.setItem("user_" + email, hashedPassword);

        alert("Registration successful");

        window.location.href = "index.html";
    });
}


// Login

var loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        var email = document.getElementById("email").value.trim().toLowerCase();
        var password = document.getElementById("password").value;
        var message = document.getElementById("message");

        if (email == "" || password.trim() == "") {
            message.innerText = "Please fill all fields";
            return;
        }

        var savedPassword = localStorage.getItem("user_" + email);
        var hashedPassword = await hashPassword(password);

        if (savedPassword == hashedPassword) {

            sessionStorage.setItem("loggedInUser", email);

            window.location.href = "dashboard.html";

        } else {
            message.innerText = "Invalid email or password";
        }
    });
}


// Dashboard authentication

var dashboard = document.getElementById("dashboard");

function checkLogin() {

    var user = sessionStorage.getItem("loggedInUser");

    if (user == null) {

        dashboard.hidden = true;
        window.location.replace("index.html");

    } else {

        dashboard.hidden = false;

        document.getElementById("userEmail").innerText = user;
    }
}

if (dashboard) {
    checkLogin();

    window.addEventListener("pageshow", checkLogin);
}


// Logout

var logout = document.getElementById("logout");

if (logout) {

    logout.addEventListener("click", function() {

        sessionStorage.removeItem("loggedInUser");

        dashboard.hidden = true;

        window.location.replace("index.html");
    });
}
