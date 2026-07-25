import { Request, Response } from "express";
import * as documentService from "../services/document.service";

export const uploadDocument = async (
    req: Request,
    res: Response
) => {

    try {

        if (!req.file) {

            return res.status(400).json({
                success: false,
                message: "No PDF uploaded"
            });

        }

        const { chatId } = req.body;

        const document =
            await documentService.uploadDocument(

    chatId,

    req.file.filename,      // storedName

    req.file.originalname,

    req.file.mimetype,

    req.file.size

);

        res.status(201).json({

            success: true,

            document

        });

    }

    catch (err: any) {

    console.error("UPLOAD ERROR:");
    console.error(err);

    res.status(500).json({

        success: false,

        message: err.message

    });

}

};

export const getDocuments = async (

    req: Request,

    res: Response

) => {

    try {

        const chatId = req.params.chatId as string;

        const documents =
            await documentService.getDocuments(
                chatId
            );

        res.json({

            success: true,

            documents

        });

    }

    catch (err: any) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};