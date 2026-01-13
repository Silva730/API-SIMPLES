import { User } from "../models/user.model.js";

const users: User[] = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" } 
];

export function getAllUsers(): User[] {
    return users;
}

export function getUserById(id: number): User | undefined {
    return users.find(user => user.id === id);
}
