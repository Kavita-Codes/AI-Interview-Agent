import express from "express"
import { googleAuth, login, logout, register } from "../controllers/auth.controller.js"

const authRouter = express.Router()

authRouter.post("/google", googleAuth)
authRouter.post("/register", register)
authRouter.post("/login", login)
authRouter.get("/logout", logout)

export default authRouter