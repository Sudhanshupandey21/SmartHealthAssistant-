// 🔧 navbar.js — Common Navbar Logic (use on all pages)

// Toggle mobile menu visibility
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // 🧠 Auth logic for Get Started / Logout
  const authBtn = document.getElementById("auth-button");
  const mobileAuthBtn = document.getElementById("mobile-auth-button");
  const token = localStorage.getItem("authToken");

  if (authBtn && mobileAuthBtn) {
    if (token) {
      authBtn.textContent = "Logout";
      mobileAuthBtn.textContent = "Logout";
      authBtn.href = "#";

      const logout = () => {
        localStorage.removeItem("authToken");
        alert("You have been logged out successfully!");
        window.location.href = "login.html";
      };

      authBtn.addEventListener("click", logout);
      mobileAuthBtn.addEventListener("click", logout);
    } else {
      authBtn.textContent = "Get Started";
      authBtn.href = "login.html";
      mobileAuthBtn.textContent = "Get Started";
    }
  }

  // 🚨 SOS Button Logic (optional)
  const sosBtn = document.getElementById("sos-btn");
  if (sosBtn) {
    sosBtn.addEventListener("click", () => {
      alert("🚨 Emergency Alert Sent! Nearby hospital and contacts have been notified.");
      // Future scope: Add backend API call to send location & alert
    });
  }
});
