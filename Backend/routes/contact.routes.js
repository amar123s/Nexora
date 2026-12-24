import { Router } from "express";
import { getContacts,getcontact,createcontact,updateContact,deleteContact } from "../controller/contact.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router=Router();
router.use(protect);
router.route("/").get(getContacts).post(createcontact);
router.route("/:id").get(getcontact).put(updateContact).delete(deleteContact);

export default router;
