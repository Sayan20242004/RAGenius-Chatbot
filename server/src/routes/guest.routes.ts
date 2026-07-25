import { Router } from "express";
import { createGuest } from "../controllers/guest.controller";

console.log("✅ Guest routes loaded");
const router = Router();
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Guest Route Works"
  });
});


router.post("/create", createGuest);

export default router;