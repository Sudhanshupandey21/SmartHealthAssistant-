document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const errorMsg = document.getElementById("login-error");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Store token & user details in localStorage
        localStorage.setItem("authToken", data.token);

        // Name & email from backend
        localStorage.setItem("userName", data.user?.name || "User");
        localStorage.setItem("userEmail", data.user?.email || "");

        //  Profile picture (if exists)
        if (data.user?.profilePic) {
          localStorage.setItem("profilePic", data.user.profilePic);
        } else {
          localStorage.setItem("profilePic", "");
        }

        // Redirect to dashboard
        window.location.href = "health_dashboard.html";
      } else {
        errorMsg.textContent = data.message || "Login failed";
        errorMsg.classList.remove("hidden");
      }
    } catch (error) {
      errorMsg.textContent = "Server error. Try again later.";
      errorMsg.classList.remove("hidden");
      console.error("Login Error:", error);
    }
  });
});
