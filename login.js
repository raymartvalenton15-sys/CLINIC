// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;


    // Get the registered account
    const savedAccount =
        localStorage.getItem("clinicAccount");


    // Check if an account exists
    if (!savedAccount) {

        alert("No account found. Please create an account first.");

        return;
    }


    // Convert saved account into an object
    const account =
        JSON.parse(savedAccount);


    // Check username and password
    if (
        username === account.username &&
        password === account.password
    ) {

        // Save login status
        localStorage.setItem("isLoggedIn", "true");


        // SHOW CUSTOM SUCCESS MESSAGE
        showLoginSuccess(account.fullname);

    }

    else {

      showLoginError();

    }

});


// ================= SUCCESS MESSAGE =================

function showLoginSuccess(fullname) {

    const message = document.createElement("div");

    message.className = "login-success";

    message.innerHTML = `
        
        <div class="success-check">
            ✓
        </div>

        <div class="success-content">

            <strong>Login Successful!</strong>

            <p>
                Welcome, ${fullname}!
            </p>

        </div>

    `;

    document.body.appendChild(message);


    // Redirect to dashboard after 2 seconds

    setTimeout(function() {

        window.location.href = "index.html";

    }, 2000);

}


// ================= SHOW / HIDE PASSWORD =================

function togglePassword() {

    const password =
        document.getElementById("password");

    const button =
        document.getElementById("showPassword");


    if (password.type === "password") {

        password.type = "text";

        button.textContent = "👁";

    }

    else {

        password.type = "password";

        button.textContent = "⌣";

    }

}


// ================= FORGOT PASSWORD =================

function forgotPassword() {

    alert(
        "Please contact the clinic administrator to reset your password."
    );

}
// ================= LOGIN ERROR POPUP =================

function showLoginError() {

    const popup = document.createElement("div");

    popup.className = "login-error-overlay";

    popup.innerHTML = `

        <div class="login-error-popup">

            <div class="error-icon">
                !
            </div>

            <h2>Login Failed</h2>

            <p>
                Incorrect username or password.
            </p>

            <button onclick="closeLoginError()">
                OK
            </button>

        </div>

    `;

    document.body.appendChild(popup);

}


// ================= CLOSE ERROR POPUP =================

function closeLoginError() {

    const popup =
        document.querySelector(".login-error-overlay");

    if (popup) {

        popup.remove();

    }

}