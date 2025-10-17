// API base URLs (update as per your backend)
const OTP_API_BASE = "http://localhost:5000/api/otp";  //otp ka route yaha set kar rha hu 
const SIGNUP_API = "http://localhost:5000/api/auth/register";  // sign up route hai ye 

const sendOtpBtn = document.getElementById("sendOtp");
const otpStatus = document.getElementById("otp-status");
const emailInput = document.getElementById("email");
const signupForm = document.getElementById("signupForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const passwordError = document.getElementById("password-error");

//  Send OTP
sendOtpBtn.addEventListener("click", async () => {
    if (!emailInput.value) {
        alert("Please enter your email first");
        return;
    }
    try {
        const res = await fetch(`${OTP_API_BASE}/send`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email: emailInput.value })
        });

        const data = await res.json();
        if (res.ok) {
            otpStatus.textContent = "OTP sent successfully. Check your email.";
            otpStatus.classList.remove("hidden", "text-red-500");
            otpStatus.classList.add("text-green-600");
        } else {
            otpStatus.textContent = data.message || "Failed to send OTP";
            otpStatus.classList.remove("hidden", "text-green-600");
            otpStatus.classList.add("text-red-500");
        }
    } catch (err) {
        alert("Error sending OTP: " + err.message);
    }
});

// Form Submit (Verify OTP + Signup)
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (password.value !== confirmPassword.value) {
        passwordError.classList.remove("hidden");
        return;
    }
    passwordError.classList.add("hidden");

    try {
        // 1️⃣ Verify OTP
        const res = await fetch(`${OTP_API_BASE}/verify`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                email: emailInput.value,
                otp: document.getElementById("otp").value
            })
        });

        const verifyData = await res.json();
        if (!res.ok) {
            alert("OTP Verification Failed: " + verifyData.message);
            return;
        }

        // 2️⃣ Call Signup API
        const signupRes = await fetch(SIGNUP_API, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                name: document.getElementById("name").value,
                email: emailInput.value,
                mobileNumber: document.getElementById("phone").value,
                password: password.value,
                confirmPassword: confirmPassword.value
            })
        });

        const signupData = await signupRes.json();
        if (signupRes.ok) {
            alert("Account Created Successfully!");
            window.location.href = "login.html";
        } else {
            alert("Signup Failed: " + signupData.message);
        }
    } catch (err) {
        alert("Server error: " + err.message);
    }
});
