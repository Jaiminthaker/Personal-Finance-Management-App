import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    transactions: [
      {
        id: "t1",
        type: "expense",
        category: "Groceries",
        amount: 42.5,
        currency: "USD",
        occurredAt: "2024-07-12"
      }
    ]
  });
});

router.post("/", (req, res) => {
  return res.status(201).json({ transaction: req.body });
});

router.put("/:id", (req, res) => {
  return res.json({ transaction: { id: req.params.id, ...req.body } });
});

router.delete("/:id", (req, res) => {
  return res.json({ message: "Deleted" });
});

export default router;
