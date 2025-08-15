import express from 'express'
import * as controller from "./controller"
const router = express.Router()


router.post("/signup", controller.SignUp)
router.post("/login", controller.Login)


export default router
