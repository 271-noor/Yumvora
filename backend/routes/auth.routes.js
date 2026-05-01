import express from "express";
import { signIn, signOut, signUp } from "../controllers/auth.controllers.js";

const authRouter = express.Router()

// set router for sign up
authRouter.post("/signup", signUp)

// set router for sign in
authRouter.post("/signin", signIn)

// set router for sign out
authRouter.get("/signout", signOut)

export default authRouter

