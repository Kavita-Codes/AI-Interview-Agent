import bcrypt from "bcryptjs";
import generateToken from "../config/token.js";
import User from "../models/user.model.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: false,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const toPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  credits: user.credits,
});

const establishSession = async (res, user) => {
  const token = await generateToken(user._id);
  res.cookie("token", token, COOKIE_OPTIONS);
  return toPublicUser(user);
};

const normalizeEmail = (email) => String(email).trim().toLowerCase();

export const googleAuth = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const normalizedEmail = normalizeEmail(email);
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      user = await User.create({ name: String(name).trim(), email: normalizedEmail });
    }

    const userPayload = await establishSession(res, user);

    return res.status(200).json({
      message: "Google login successful",
      user: userPayload,
    });
  } catch (error) {
    console.log("Google authentication error:", error.message);
    return res.status(500).json({ message: "Authentication failed" });
  }
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters long",
      });
    }

    const normalizedEmail = normalizeEmail(email);
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    const userPayload = await establishSession(res, user);

    return res.status(201).json({
      message: "Account created successfully",
      user: userPayload,
    });
  } catch (error) {
    console.log("Registration error:", error.message);
    return res.status(500).json({ message: "Registration failed. Please try again." });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const normalizedEmail = normalizeEmail(email);
    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "This account was created with Google. Please continue with Google.",
      });
    }

    const isPasswordValid = await bcrypt.compare(String(password), user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const userPayload = await establishSession(res, user);

    return res.status(200).json({
      message: "Login successful",
      user: userPayload,
    });
  } catch (error) {
    console.log("Login error:", error.message);
    return res.status(500).json({ message: "Login failed. Please try again." });
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("token");

    return res.status(200).json({
      message: "Successfully logged out",
    });
  } catch (error) {
    console.error("Logout error:", error.message);
    return res.status(500).json({ message: "Logout failed" });
  }
};
