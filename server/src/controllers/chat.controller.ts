import { Request, Response } from "express";
import * as chatService from "../services/chat.service";
import * as messageService from "../services/message.service";

export const createChat = async (
    req: Request,
    res: Response
) => {

    try {

        const {
            ownerType,
            ownerId,
        } = req.body;

        const chat =
            await chatService.createChat(
                ownerType,
                ownerId
            );

        res.status(201).json({
            success: true,
            chat,
        });

    } catch (err: any) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }

};


export const getChats = async (
    req: Request,
    res: Response
) => {

    try {

        const {
            ownerType,
            ownerId,
        } = req.query;

        const chats =
            await chatService.getChats(
                ownerType as "guest" | "user",
                ownerId as string
            );

        res.json({
            success: true,
            chats,
        });

    } catch (err: any) {

         console.error("=================================");
    console.error("ASK QUESTION ERROR");
    console.error(err);
    console.error(err?.stack);
    console.error("=================================");


        res.status(500).json({
            success: false,
            message: err.message,
        });

    }

};

export const askQuestion = async (

    req: Request,

    res: Response

) => {

    console.log("REQ BODY");
    console.dir(req.body, { depth: null });

    try {

        const {

    chatId,

    question,

    attachments = []

} = req.body;

console.log("BODY ATTACHMENTS");
console.log(JSON.stringify(attachments, null, 2));

const data =

    await messageService.askQuestion(

        chatId,

        question,

        attachments

    );

        res.json({

            success: true,

            ...data

        });

    }

    catch (err: any) {

         console.error("=================================");
    console.error("ASK QUESTION ERROR");
    console.error(err);
    console.error(err?.stack);
    console.error("=================================");


        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


export const getMessages = async (

    req: Request,

    res: Response

) => {

    try {

        const chatId = req.params.chatId as string;

        const messages =

            await messageService.getMessages(

                chatId

            );

        res.json({

            success: true,

            messages

        });

    }

    catch (err: any) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

export const searchChats = async (

    req: Request,

    res: Response

) => {

    try {

        const {

            ownerType,

            ownerId,

            q

        } = req.query;

        const chats =

            await chatService.searchChats(

                ownerType as "guest" | "user",

                ownerId as string,

                q as string

            );

        res.json({

            success: true,

            chats

        });

    }

    catch (err: any) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};