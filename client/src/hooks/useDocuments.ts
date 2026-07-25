import { useEffect, useState } from "react";

import * as documentService from "../services/document.service";

import type { Document } from "../types/document";

export default function useDocuments(
    chatId: string
) {

    const [documents, setDocuments] =
        useState<Document[]>([]);

    const loadDocuments = async () => {

        if (!chatId) return;

        const docs =
            await documentService.getDocuments(chatId);

        setDocuments(docs);
    };

    useEffect(() => {

        loadDocuments();

    }, [chatId]);

    return {
        documents,
        loadDocuments
    };
}