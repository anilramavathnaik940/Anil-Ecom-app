import express from 'express';
import {getAllUser ,userRegister, userLogin, verifyToken} from "../controller/userController.js";

const userRouter = express.Router();

userRouter.get("/", getAllUser);
userRouter.post("/register", userRegister);
userRouter.post("/login", userLogin);
userRouter.post("/verify", verifyToken)


export default userRouter;