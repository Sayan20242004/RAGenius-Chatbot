import api from "../api/axios";

export const uploadDocument = async (
    chatId: string,
    file: File
) => {

    const form = new FormData();

    form.append("chatId", chatId);
    form.append("pdf", file);

    const res = await api.post(
        "/document/upload",
        form
    );

    return res.data.document;
};

export const getDocuments = async (
    chatId: string
) => {

    const res = await api.get(
        `/document/${chatId}`
    );

    return res.data.documents;
};