import { Request, Response } from "express";
import * as authService from "../services/auth.service";

export const signup = async (
    req: Request,
    res: Response
) => {

    console.log("Received guestId:", req.body.guestId);

    try {

        const {
            name,
            email,
            password,
            guestId
        } = req.body;

        const data =
            await authService.signup(
                name,
                email,
                password,
                guestId
            );

        res.status(201).json({
            success: true,
            ...data,
        });

    } catch (err: any) {

        res.status(400).json({
            success: false,
            message: err.message,
        });

    }

};

export const login = async (
    req: Request,
    res: Response
) => {

    console.log("Received guestId:", req.body.guestId);

    try {

        const {
            email,
            password,
            guestId
        } = req.body;

        const data =
            await authService.login(
                email,
                password,
                guestId
            );

        res.json({
            success: true,
            ...data
        });

    } catch (err: any) {

        res.status(400).json({
            success: false,
            message: err.message
        });

    }

};