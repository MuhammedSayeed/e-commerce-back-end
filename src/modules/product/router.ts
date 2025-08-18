import express from "express";
import * as controller from "./controller"

const router = express.Router();

router.get("/", controller.getAllProducts)
router.get("/:id", controller.getProductById)
router.post("/", controller.createProduct)
router.delete("/", controller.deleteProduct)



export default router;