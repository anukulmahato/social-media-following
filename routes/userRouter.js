import express from "express";
import { createUser, getAllUser } from "../controllers/userController.js";


const router = express.Router();

//routing
router.get("/", getAllUser);
router.post("/", createUser)

//export router
export default router;
