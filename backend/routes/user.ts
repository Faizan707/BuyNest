import { Router } from "express";
import { createUserController, loginUserController } from "../controllers/user";

const userRouter = Router();

userRouter.post("/register", createUserController);
userRouter.post("/login", loginUserController);

export default userRouter;
