import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/request-otp", (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  return res.json({ message: "OTP sent", email });
});

router.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }
  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1d" });
  return res.json({
    token,
    user: {
      id: "demo-user",
      email
    }
  });
});

router.post("/logout", (_req, res) => res.json({ message: "Logged out" }));

export default router;
