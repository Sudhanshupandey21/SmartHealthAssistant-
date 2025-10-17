// ======================
// MOBILE MENU TOGGLE
// ======================
document.getElementById("mobile-menu-button").addEventListener("click", () => {
  const mobileMenu = document.getElementById("mobile-menu");
  mobileMenu.classList.toggle("hidden");
});

// ======================
// DASHBOARD INTERACTIVITY
// ======================
document.addEventListener("DOMContentLoaded", () => {
  // Animate progress bars
  const progressBars = document.querySelectorAll('[style*="width:"]');
  progressBars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0%";
    setTimeout(() => {
      bar.style.transition = "width 1s ease-out";
      bar.style.width = width;
    }, 500);
  });

  // Checkbox interaction
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", function () {
      const label = this.nextElementSibling;
      if (this.checked) {
        label.classList.add("line-through", "text-text-tertiary");
        label.classList.remove("text-text-primary");
      } else {
        label.classList.remove("line-through", "text-text-tertiary");
        label.classList.add("text-text-primary");
      }
    });
  });

  // Last updated clock
  setInterval(() => {
    const lastUpdated = document.querySelector('[class*="Last updated"]');
    if (lastUpdated) {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      lastUpdated.textContent = `Today, ${timeString}`;
    }
  }, 60000);
});

// ======================
// HEALTH SCORE ANIMATION
// ======================
function animateHealthScore() {
  const scoreElement = document.querySelector(
    ".text-3xl.font-bold.text-primary"
  );
  if (scoreElement) {
    let currentScore = 0;
    const targetScore = 85;
    const increment = targetScore / 50;

    const timer = setInterval(() => {
      currentScore += increment;
      if (currentScore >= targetScore) {
        currentScore = targetScore;
        clearInterval(timer);
      }
      scoreElement.textContent = Math.round(currentScore);
    }, 20);
  }
}
window.addEventListener("load", () => {
  setTimeout(animateHealthScore, 1000);
});

// ======================
// USER INFO (NAME + PHOTO)
// ======================
document.addEventListener("DOMContentLoaded", () => {
  const welcomeText = document.getElementById("welcome-text");
  const profileName = document.getElementById("profile-name");
  const profileImage = document.getElementById("profile-image");

  const userName = localStorage.getItem("userName");
  const profilePic = localStorage.getItem("profilePic");

  if (welcomeText) {
    welcomeText.textContent = userName
      ? `Welcome back, ${userName}! 👋`
      : "Welcome back, Guest! 👋";
  }

  if (profileName && userName) profileName.textContent = userName;
  if (profileImage && profilePic && profilePic.trim() !== "") {
    profileImage.src = `http://localhost:5000${profilePic}`;
  }

  // ======================
  // PROFILE DROPDOWN + LOGOUT + CHANGE PHOTO
  // ======================
  const dropdown = document.getElementById("profile-dropdown");
  const changePhotoBtn = document.getElementById("change-photo-btn");
  const logoutBtn = document.getElementById("logout-btn");
  const fileInput = document.getElementById("profile-file-input");

  // Toggle dropdown
  profileImage.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
  });

  // Close dropdown on outside click
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target) && !profileImage.contains(e.target)) {
      dropdown.classList.add("hidden");
    }
  });

  // Open file input on button click
  changePhotoBtn.addEventListener("click", () => fileInput.click());

  // Handle file upload
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const res = await fetch("http://localhost:5000/api/auth/update-profile-pic", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("profilePic", data.profilePic);
        profileImage.src = `http://localhost:5000${data.profilePic}`;
        alert("Profile picture updated!");
      } else {
        alert(data.message || "Failed to upload profile picture");
      }
    } catch (err) {
      console.error("Upload Error:", err);
      alert("Server error while uploading photo.");
    }
  });

  // Logout
  logoutBtn.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "login.html";
  });
});
