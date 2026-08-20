// ================= DOCTOR DATA =================

const doctors = {

    "General Consultation": [
        "Dr. Maria Santos",
        "Dr. John Reyes",
        "Dr. Angela Cruz"
    ],

    "Dental Care": [
        "Dr. Michael Garcia",
        "Dr. Sofia Ramos"
    ],

    "Pediatrics": [
        "Dr. Daniel Torres",
        "Dr. Patricia Mendoza"
    ],

    "Cardiology": [
        "Dr. Robert Flores",
        "Dr. Andrea Villanueva"
    ],

    "Dermatology": [
        "Dr. Carlos Navarro",
        "Dr. Christine Aquino"
    ]

};


// ================= DEPARTMENT CHANGE =================

const department =
    document.getElementById("department");

const doctor =
    document.getElementById("doctor");


department.addEventListener("change", function () {

    const selectedDepartment =
        department.value;

    doctor.innerHTML =
        '<option value="">Choose a doctor</option>';

    if (selectedDepartment === "") {
        return;
    }

    doctors[selectedDepartment].forEach(function (doctorName) {

        const option =
            document.createElement("option");

        option.value = doctorName;

        option.textContent = doctorName;

        doctor.appendChild(option);

    });

});


// ================= DATE VALIDATION =================

const dateInput =
    document.getElementById("date");


// Prevent users from selecting past dates

const today =
    new Date().toISOString().split("T")[0];

dateInput.min = today;


// ================= APPOINTMENT FORM =================

const appointmentForm =
    document.getElementById("appointmentForm");


appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const selectedDepartment =
        document.getElementById("department").value;

    const selectedDoctor =
        document.getElementById("doctor").value;

    const selectedDate =
        document.getElementById("date").value;

    const selectedTime =
        document.getElementById("time").value;

    const phone =
        document.getElementById("phoneNumber").value;


    if (
        selectedDepartment === "" ||
        selectedDoctor === "" ||
        selectedDate === "" ||
        selectedTime === "" ||
        phone === ""
    ) {

        alert(
            "Please complete all appointment details."
        );

        return;
    }


    alert(
        "Appointment successfully booked!\n\n" +

        "Department: " +
        selectedDepartment +

        "\nDoctor: " +
        selectedDoctor +

        "\nDate: " +
        selectedDate +

        "\nTime: " +
        selectedTime +

        "\nPhone: " +
        phone
    );


    appointmentForm.reset();

    doctor.innerHTML =
        '<option value="">Choose a doctor</option>';

});


// ================= LOGIN =================

function logout() {

    alert("You have been logged out successfully.");

    window.location.href = "login.html";

}

// ================= CONTACT =================

function contactUs() {

    alert(
        "You can contact CareWell Clinic at:\n\n" +
        "+63 919 670 7355"
    );

}

// ================= LOG OUT CONFIRMATION =================

function showLogoutPopup() {

    const popup = document.createElement("div");

    popup.className = "logout-overlay";

    popup.innerHTML = `

        <div class="logout-popup">

            <div class="logout-icon">
                ?
            </div>

            <h2>Are You Sure?</h2>

            <p>
                Do you really want to log out?
            </p>

           


            <div class="logout-buttons">

                <button
                    class="logout-no"
                    onclick="closeLogoutPopup()"
                >
                    No
                </button>


                <button
                    class="logout-yes"
                    onclick="confirmLogout()"
                >
                    Yes, Log Out
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(popup);
}


// ================= CLOSE POPUP =================

function closeLogoutPopup() {

    const popup =
        document.querySelector(".logout-overlay");

    if (popup) {

        popup.remove();

    }

}


// ================= CONFIRM LOG OUT =================

function confirmLogout() {

    // Remove login status

    localStorage.removeItem("isLoggedIn");


    // Go to login page

    window.location.href = "login.html";

}
// ================= LOG OUT CONFIRMATION =================

function showLogoutPopup() {

    const popup = document.createElement("div");

    popup.className = "logout-overlay";

    popup.innerHTML = `

        <div class="logout-popup">

            <div class="logout-icon">
                ?
            </div>

            <h2>Are You Sure?</h2>

            <p>
                Do you really want to log out?
            </p>

            <span>
                
            </span>


            <div class="logout-buttons">

                <button
                    class="logout-no"
                    onclick="closeLogoutPopup()"
                >
                    No
                </button>


                <button
                    class="logout-yes"
                    onclick="confirmLogout()"
                >
                    Yes, Log Out
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(popup);
}


// ================= CLOSE POPUP =================

function closeLogoutPopup() {

    const popup =
        document.querySelector(".logout-overlay");

    if (popup) {

        popup.remove();

    }

}


// ================= CONFIRM LOG OUT =================

function confirmLogout() {

    // Remove login status

    localStorage.removeItem("isLoggedIn");


    // Go to login page

    window.location.href = "login.html";

}