
const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    const user = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        registerMessage.textContent =
            "Registration successful! Welcome to TechStore.";

        registerMessage.style.color = "green";

        registerForm.reset();

    } catch (error) {

        registerMessage.textContent =
            error.message || "Registration failed.";

        registerMessage.style.color = "red";
    }
});
