const express = require("express");
const userControllers = require("../controllers/userControllers");

const router = express.Router();

router.post("/register", userControllers.registerUser);

router.post("/login", userControllers.loginUser);

router.get("/current", userControllers.getCurrentUser);

router.post("/logout", userControllers.logoutUser);


module.exports = router;
