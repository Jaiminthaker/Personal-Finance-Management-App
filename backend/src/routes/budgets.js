import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    budgets: [
      { id: "b1", category: "Housing", amount: 1500, spent: 1250 }
    ]
  });
});

router.post("/", (req, res) => {
  return res.status(201).json({ budget: req.body });
});

export default router;
