// ================= SIGN UP =================

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form values
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Check passwords
    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;
    }

    // Check password length
    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }

    // Save account
    const account = {
        fullname: fullname,
        email: email,
        phone: phone,
        username: username,
        password: password
    };

    localStorage.setItem(
        "clinicAccount",
        JSON.stringify(account)
    );

    // SHOW SUCCESS POPUP
    showSignupSuccess(fullname);

});


// ================= SUCCESS POPUP =================

function showSignupSuccess(fullname) {

    const popup = document.createElement("div");

    popup.className = "signup-success";

    popup.innerHTML = `
    
        <div class="signup-success-icon">
            ✓
        </div>

        <h2>Account Created!</h2>

        <p>
            Welcome, <strong>${fullname}</strong>!
        </p>

        <span>
            Your account has been created successfully.
        </span>

    `;

    document.body.appendChild(popup);


    // Go to login after 2 seconds

    setTimeout(function() {

        window.location.href = "login.html";

    }, 2000);

}


// ================= SHOW / HIDE PASSWORD =================

function togglePassword(inputId, buttonId) {

    const password =
        document.getElementById(inputId);

    const button =
        document.getElementById(buttonId);


    if (password.type === "password") {

        password.type = "text";

        button.textContent = "👁";

    } else {

        password.type = "password";

        button.textContent = "⌣";

    }

}