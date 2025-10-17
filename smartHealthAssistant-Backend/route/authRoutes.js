const express = require("express");
const {
  registerUser,
  loginUser,
  upload,
  updateProfilePic,
} = require("../controllers/authControllers");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post(
  "/update-profile-pic",
  authMiddleware,
  upload.single("profilePic"),
  updateProfilePic
);

module.exports = router;
