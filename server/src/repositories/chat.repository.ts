import Chat from "../models/Chat";

export const createChat = async (
    data: any
) => {
    return Chat.create(data);
};

export const getChats = async (
    ownerType: "guest" | "user",
    ownerId: string
) => {
    return Chat.find({
        ownerType,
        ownerId,
    }).sort({
        updatedAt: -1,
    });
};

export const findById = async (
    id: string
) => {
    return Chat.findById(id);
};

export const renameChat = async (
    id: string,
    title: string
) => {
    return Chat.findByIdAndUpdate(
        id,
        {
            title,
        },
        {
            new: true,
        }
    );
};

export const deleteChat = async (
    id: string
) => {
    return Chat.findByIdAndDelete(id);
};

export const updateTitle = async (

    chatId: string,

    title: string

) => {

    return Chat.findByIdAndUpdate(

        chatId,

        {
            title
        }

    );

};

export const updateChat = async (
    chatId: string,
    update: any
) => {

    return Chat.findByIdAndUpdate(

        chatId,

        update,

        {
            new: true
        }

    );

};

export const getChat = async (
    chatId: string
) => {

    return Chat.findById(chatId);

};

export const searchChats = async (

    ownerType: "guest" | "user",

    ownerId: string,

    query: string

) => {

    return Chat.find({

        ownerType,

        ownerId,

        title: {

            $regex: query,

            $options: "i"

        }

    }).sort({

        updatedAt: -1

    });

};

export const migrateGuestChats = async (
    guestId: string,
    userId: string
) => {

    return Chat.updateMany(

        {
            ownerType: "guest",
            ownerId: guestId
        },

        {
            $set: {
                ownerType: "user",
                ownerId: userId
            }
        }

    );

};