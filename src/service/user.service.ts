import * as UserRepository from "../repository/user.repository.js";
import { User } from "../models/user.model.js";

export function getAllUsers(): User[] {
    return UserRepository.getAllUsers();
}

export function getUserById(id: number): User {
    const user = UserRepository.getUserById(id);
    if (!user) {
        throw new Error("User not found");
    }
    return user;
}