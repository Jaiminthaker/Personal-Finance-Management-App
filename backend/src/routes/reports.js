import { Router } from "express";

const router = Router();

router.get("/monthly", (_req, res) => {
  return res.json({
    report: {
      income: 4820,
      expenses: 2940,
      savings: 880,
      topCategories: [
        { category: "Housing", total: 1250 },
        { category: "Food", total: 520 }
      ]
    }
  });
});

router.get("/trends", (_req, res) => {
  return res.json({
    trend: [
      { month: "2024-01", net: 1200 },
      { month: "2024-02", net: 1350 },
      { month: "2024-03", net: 1500 }
    ]
  });
});

export default router;
