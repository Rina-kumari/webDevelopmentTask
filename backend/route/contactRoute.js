import { Router } from "express";
import { addContact, getAllContacts} from "../controllers/contactController.js";

const router = Router();

router.post("/",addContact);       
router.get("/",getAllContacts);      

export default router;