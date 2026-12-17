
const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", event => {
    event.preventDefault();

    const user = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        password: document.getElementById("password").value
    };

    if (
        user.name.length < 2 ||
        !user.phone ||
        !user.address ||
        user.password.length < 8
    ) {
        registerMessage.textContent =
            "Please complete all fields correctly.";

        registerMessage.style.color = "red";
        return;
    }

    const users = JSON.parse(
        localStorage.getItem("store_users") || "[]"
    );

    const phoneExists = users.some(
        existingUser => existingUser.phone === user.phone
    );

    if (phoneExists) {
        registerMessage.textContent =
            "This phone number is already registered.";

        registerMessage.style.color = "red";
        return;
    }

    users.push(user);

    localStorage.setItem(
        "store_users",
        JSON.stringify(users)
    );

    registerMessage.textContent =
        "Registration successful! Welcome to TechStore.";

    registerMessage.style.color = "green";

    registerForm.reset();
});
