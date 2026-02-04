import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    categories: [
      { id: "c1", name: "Groceries", type: "expense" },
      { id: "c2", name: "Salary", type: "income" }
    ]
  });
});

router.post("/", (req, res) => {
  return res.status(201).json({ category: req.body });
});

export default router;
