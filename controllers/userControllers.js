const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide all fields");

  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.findOne({ email });
  if (user) {
    res.status(400);
    throw new Error("User already exists");
  }
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });


  res.status(201).json(
    {
      message: "User registered successfully",
      user: {
        name,
        email,
      },  
    }
  );
});

const loginUser = asyncHandler(async (req, res) => {


  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("Please provide all fields");
  }
  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.status(200).json({
    message: "User logged in successfully",
    user: user,
    token: token,
  });
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json(
    {
      message: "User logged in successfully",
      user: user,
    }
  );
});


const logoutUser = asyncHandler(async (req, res) => {
  res.status(200).json({ message: "User logged out" });
});

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
};
