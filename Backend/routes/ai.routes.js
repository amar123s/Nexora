import { Router } from "express";
import { aiStatus,leadSummary,generateEmailDraft,salesInsights } from "../controller/ai.controller.js";
import {protect} from "../middleware/auth.middleware.js";

const router=Router()

router.use(protect);

router.get("/status",aiStatus);
router.post("/lead-summar",leadSummary);
router.post("/generate-email",generateEmailDraft);
router.post("/sales-insights",salesInsights);

export default router;