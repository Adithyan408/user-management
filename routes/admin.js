import express from "express";
import { loadLogin } from "../controller/adminController.js";
const router = express.Router();

router.get("/login", loadLogin);

export default router;
