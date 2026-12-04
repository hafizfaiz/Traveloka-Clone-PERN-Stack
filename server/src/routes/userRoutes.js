import { Router } from "express";
import { findAll } from "../controllers/userController.js";

const router = Router();

router.get("/", findAll);

export default router;