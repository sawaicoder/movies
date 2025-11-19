function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (name === "" || email === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("username", name);
    localStorage.setItem("email", email);
    localStorage.setItem("password", pass);

    document.getElementById("result").innerText = "Account Created Successfully!";
    alert("Signup Successful! Now login.");

    showLogin();
}

function login() {
    let logemail = document.getElementById("logname").value;
    let logpass = document.getElementById("logpass").value;

    let email = localStorage.getItem("email");
    let password = localStorage.getItem("password");

    if (!email || !password) {
        alert("No account found. Please sign up first.");
        return;
    }

    if (email === logemail && password === logpass) {
        alert("Login Successful!");
        window.location.href = "index.html";  // redirect to home page
    } else {
        alert("Wrong email or password");
    }
}
