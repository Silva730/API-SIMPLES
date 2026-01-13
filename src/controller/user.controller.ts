
import { Request, Response } from "express";
import * as UserService from "../service/user.service.js";


export function getUser(req: Request, res: Response) {
    const users = UserService.getAllUsers();
    res.json(users);
}


export function getUserById(req: Request, res: Response) {
    try {
    const id = Number(req.params.id);
    const user = UserService.getUserById(id);
    res.json(user);

    } catch (error) {
    if ((error as Error).message === "User not found") {
        res.status(400).json({ message: "Invalid user ID" });
        console.error("Invalid user ID");
    } else {
        res.status(500).json({ message: "Internal server error" });
        console.error("Internal server error:", error);
    }
  }
}