import express from "express";
import { signUp ,signIn , deleteUser, updateUserRole, getUser, updateUserImage, getUsers, deleteUsers} from "./user.controller.js";
import { authMiddleware } from "../../MiddleWare/MiddleWare.js";
import { upload } from "../../MiddleWare/uploadImages.js";


const userRouter = express.Router();

userRouter.get("/getUsers",authMiddleware,getUsers);
userRouter.post("/register",upload.single("image"),signUp);
userRouter.post("/login", signIn);
userRouter.post("/deleteUser/:id", deleteUser);
userRouter.put('/update-role/:userId', updateUserRole);
userRouter.get("/getuser/:id", getUser);
userRouter.post("/updateUserImage/:id",upload.single("image"),authMiddleware, updateUserImage);
userRouter.delete("/deleteUsers",deleteUsers);

export default userRouter;