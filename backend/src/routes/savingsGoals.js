import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    goals: [
      { id: "g1", name: "Emergency Fund", targetAmount: 2000, saved: 820 }
    ]
  });
});

router.post("/", (req, res) => {
  return res.status(201).json({ goal: req.body });
});

router.post("/:id/contributions", (req, res) => {
  return res.status(201).json({
    contribution: {
      id: "sc1",
      goalId: req.params.id,
      ...req.body
    }
  });
});

export default router;
