import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    profile: {
      fullName: "Alex Johnson",
      currency: "USD",
      incomeRange: "$2,000 - $5,000",
      primaryGoal: "Save for emergencies"
    }
  });
});

router.post("/", (req, res) => {
  const { fullName, currency, incomeRange, primaryGoal } = req.body;
  return res.json({
    profile: {
      fullName,
      currency,
      incomeRange,
      primaryGoal
    }
  });
});

export default router;
