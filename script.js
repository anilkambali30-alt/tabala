
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value;

    if (name === "" || email === "" ||
        phone === "" || course === "") {

        alert("Please fill all fields!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10 digit mobile number!");
        return;
    }

    document.getElementById("message").innerText =
        "Congratulations " + name +
        "! Your registration is successful.";

    form.reset();
});
