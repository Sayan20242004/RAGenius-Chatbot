import Message from "../models/Message";

export const createMessage = async (
    data: any
) => {

    return await Message.create(data);

};

export const getMessages = async (
    chatId: string
) => {

    return await Message.find({

        chatId

    })
    .sort({

        createdAt: 1

    })
    .lean();

};

export const deleteMessages = async (
    chatId: string
) => {

    return await Message.deleteMany({

        chatId

    });

};