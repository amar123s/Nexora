import {Router} from "express";
import { getLead,getLeads,updateLead,
    deleteLead,reoderLeads,createLead } from "../controller/lead.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router= Router();

router.use(protect);
router.patch("/reorder",reoderLeads);
router.route("/").get(getLeads).post(createLead);
router.route("/:id").get(getLead).put(updateLead).delete(deleteLead);

export default router;

