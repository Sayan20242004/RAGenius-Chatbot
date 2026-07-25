import api from "../api/axios";

export const askQuestion = async (
    chatId: string,
    question: string,
    attachments: any[] = []
) => {

    const body = {
        chatId,
        question,
        attachments
    };

     console.log("POST BODY");
    console.dir(body, { depth: null });

    const res = await api.post(
        "/chat/ask",
        {
            chatId,
            question,
            attachments
        }
    );

    return res.data;
};

export const getMessages = async (
    chatId: string
) => {

    const res = await api.get(
        `/chat/${chatId}/messages`
    );

    return res.data.messages;
};