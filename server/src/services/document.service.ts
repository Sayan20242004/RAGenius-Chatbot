import fs from "fs";

import * as documentRepo from "../repositories/document.repository";
import * as pythonService from "./python.service";
import * as cloudinaryService from "./cloudinary.service";
import * as groqService from "./groq.service";
import * as chatRepo from "../repositories/chat.repository";
import { enqueueDocument } from "./sqs.service";
import path from "path";

export const uploadDocument = async (

    chatId: string,

    storedName: string,

    originalName: string,

    mimeType: string,

    size: number

) => {

    const absolutePath = path.join(
    __dirname,
    "../uploads",
    storedName
);

    // Upload PDF to Cloudinary
    const uploadResult =
        await cloudinaryService.uploadPDF(
            absolutePath
        );

    // Create document record
    const document =
        await documentRepo.createDocument({

            chatId,

            originalName,

            storedName,

            mimeType,

            size,

            cloudinaryUrl:
                uploadResult.secure_url,

            cloudinaryPublicId:
                uploadResult.public_id,

            pageCount: 0,

            chunkCount: 0,

            status: "processing",

            uploadedBy: "user",

        documentType:
            originalName.endsWith(".docx")
                ? "docx"
                : originalName.endsWith(".doc")
                ? "doc"
                : "pdf"

        });

        await enqueueDocument({
    documentId: document._id.toString(),
    chatId
});

    // Generate embeddings
    const result = await pythonService.embedDocument(

    chatId,

    document._id.toString(),

    originalName,

    uploadResult.secure_url

);
    // Generate AI summary + keywords
    const summaryData =
        await groqService.generateDocumentSummary(
            result.text
        );

    // Delete local uploaded PDF
    fs.unlinkSync(absolutePath);

    // Update document
    const updatedDocument =
        await documentRepo.updateDocument(

            document._id.toString(),

            {

                status: "ready",

                pageCount: result.pageCount,

                chunkCount: result.chunkCount,

                summary: summaryData.summary,

                keywords: summaryData.keywords

            }

        );

    return {

        documentId: updatedDocument!._id,

        documentName: updatedDocument!.originalName,

        cloudinaryUrl: updatedDocument!.cloudinaryUrl

    };

};

export const getDocuments = async (

    chatId: string

) => {

    return documentRepo.getDocuments(

        chatId

    );

};