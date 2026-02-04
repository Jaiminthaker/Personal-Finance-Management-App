import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({
    summary: {
      income: 4820,
      expenses: 2940,
      net: 1880,
      budgetUsed: 62
    },
    charts: {
      byCategory: [
        { category: "Housing", total: 1250 },
        { category: "Food", total: 520 }
      ],
      trend: [
        { month: "2024-05", net: 1400 },
        { month: "2024-06", net: 1650 },
        { month: "2024-07", net: 1880 }
      ]
    }
  });
});

export default router;
