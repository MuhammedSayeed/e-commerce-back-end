import express from "express";
import * as controller from "./controller"

const router = express.Router();

router.get("/", controller.getCategories)
router.post("/", controller.createCategory)
router.put("/:id", controller.updateCategory)
router.delete("/:id", controller.updateCategory)


export default router;