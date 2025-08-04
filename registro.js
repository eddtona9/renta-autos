document
  .getElementById("registerForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const message = document.getElementById("message");
    const errorMessage = document.getElementById("error-message");
    message.textContent = "";
    errorMessage.textContent = "";

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || "Error al registrar usuario.");
      }

      message.textContent = data.msg;
      // Opcionalmente, redirigir a la página de login
      // window.location.href = "login.html";
    } catch (error) {
      errorMessage.textContent = error.message;
    }
  });
