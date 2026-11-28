
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value;
    const course = document.getElementById("course").value;
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match!";
        return;
    }

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (!gender) {
        message.style.color = "red";
        message.textContent = "Please select your gender.";
        return;
    }

    message.style.color = "green";
    message.textContent =
        "Registration successful! Welcome, " + name + "!";

    console.log({
        name,
        email,
        mobile,
        course,
        gender: gender.value
    });

    form.reset();
});
