import mongoose from "mongoose";
import express from 'express';
import { getUsers , getUser } from "../controllers/user.controller.js";


const userRouter = express.Router();

userRouter.get('/' , getUsers);

userRouter.get('/:id' , getUser);

userRouter.post('/', (req , res) => {
    res.send({title: "Create a new user"});
})

userRouter.put("/:id" , (req , res) => {
    res.send({title: "Update user details"});
})

userRouter.delete("/:id" , (req , res) => {
    res.send({title: "Delete a user"});
})

export default userRouter;
