// ----------TOP NAVBAR
function myFunction() {
    var navbar = document.getElementById("myTopnav");
    var button = document.getElementById("menuToggle");
    navbar.classList.toggle("show");

    if (navbar.classList.contains("show")) {
        button.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        button.setAttribute("aria-expanded", "true");
    } else {
        button.innerHTML = '<i class="fa-solid fa-bars"></i>';
        button.setAttribute("aria-expanded", "false");
    }
}
// ----------FORM VALIDATION
// Get the reservation form
let form = document.getElementById("reservationForm");
// Get today's date
let today = new Date().toISOString().split("T")[0];
// Prevent past dates
document.getElementById("date").setAttribute("min", today);
// Form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();
    // Get input values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let guests = document.getElementById("guests").value;
    // Check email format
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("formMessage").innerText =
            "Please enter a valid email address.";
        return;
    }
    // Check phone number
    if (phone.trim().length < 7) {
        document.getElementById("formMessage").innerText =
            "Please enter a valid phone number.";
        return;
    }
    // Display confirmation
    document.getElementById("formMessage").innerText =
        "Thank you, " + name +
        "! Your reservation request has been received for " +
        date + " at " + time + " for " + guests + ".";
    // Clear form
    form.reset();
});
