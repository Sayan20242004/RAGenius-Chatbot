import axios from "axios";
import { env } from "../config/env";

export const embedDocument = async (

    chatId: string,

    documentId: string,

    documentName: string,

    cloudinaryUrl: string

): Promise<{

    success: boolean;

    pageCount: number;

    chunkCount: number;

    text: string;

}> => {

    const response = await axios.post(

        `${env.PYTHON_SERVICE}/embed`,

        {

            chatId,

            documentId,

            documentName,

            cloudinaryUrl

        }

    );

    return response.data;

};

export const searchDocument = async (

    chatId: string,

    question: string,

    documentIds?: string[]

): Promise<{

    documents: string[];

    metadatas: any[];

}> => {

    const response = await axios.post(

        `${env.PYTHON_SERVICE}/search`,

        {

            chatId,

            question,

            documentIds

        }

    );

    return response.data;

};

// =====================================================
// Fetch many chunks from selected document(s)
// Used for resume review / document analysis
// =====================================================

export const getDocumentChunks = async (

    chatId: string,

    documentIds: string[]

): Promise<{

    documents: string[];

    metadatas: any[];

}> => {

    const response = await axios.post(

        `${env.PYTHON_SERVICE}/document-chunks`,

        {

            chatId,

            documentIds

        }

    );

    return response.data;

};