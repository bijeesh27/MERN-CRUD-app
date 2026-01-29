import express from "express";
import {getUsers,createUser,editUser,deleteUser,} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/users", protect, adminOnly, getUsers);
router.post("/users", protect, adminOnly, createUser);
router.put("/users/:id", protect, adminOnly, editUser);
router.delete("/users/:id", protect, adminOnly, deleteUser);
export default router;
