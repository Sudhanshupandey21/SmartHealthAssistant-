document.addEventListener("DOMContentLoaded", () => {
  const authButton = document.getElementById("auth-button");
  if (!authButton) return;

  const token = localStorage.getItem("authToken");

  if (token) {
    // User is logged in → show Logout
    authButton.textContent = "Logout";
    authButton.removeAttribute("href");

    authButton.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Do you really want to logout?")) {
        localStorage.clear();
        alert("✅ Logged out successfully!");
        window.location.href = "login.html";
      }
    });
  } else {
    // User not logged in → show Get Started
    authButton.textContent = "Get Started";
    authButton.href = "login.html";
  }
});
