import * as userRepo from "../repositories/user.repository";
import { hashPassword, comparePassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";
import * as chatService from "./chat.service";

export const signup = async (
    name: string,
    email: string,
    password: string,
    guestId?: string
) => {

    const existing =
        await userRepo.findByEmail(email);

    if (existing) {

        throw new Error("Email already exists");

    }

    const hashed =
        await hashPassword(password);

    const user =
        await userRepo.createUser({

            name,
            email,
            password: hashed

        });

    const token =
        generateToken(
            user._id.toString()
        );

    if (guestId) {

    await chatService.migrateGuestChats(

        guestId,

        user._id.toString()

    );

}

    return {

        token,
        user

    };

};

export const login = async (
    email: string,
    password: string,
    guestId?: string
) => {

    const user =
        await userRepo.findByEmail(email);

    if (!user) {

        throw new Error(
            "Invalid email or password"
        );

    }

    const valid =
        await comparePassword(
            password,
            user.password
        );

    if (!valid) {

        throw new Error(
            "Invalid email or password"
        );

    }

    const token =
        generateToken(
            user._id.toString()
        );

    if (guestId) {

    await chatService.migrateGuestChats(

        guestId,

        user._id.toString()

    );

}

    return {

        token,
        user

    };

};