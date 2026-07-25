import api from "../api/axios";

export const createChat = async (

    ownerType: string,

    ownerId: string

) => {

    const res = await api.post(

        "/chat/create",

        {

            ownerType,

            ownerId

        }

    );

    return res.data.chat;

};

export const getChats = async (

    ownerType: string,

    ownerId: string

) => {

    const res = await api.get(

        "/chat",

        {

            params: {

                ownerType,

                ownerId

            }

        }

    );

    return res.data.chats;

};

export const searchChats = async (

    ownerType: string,

    ownerId: string,

    q: string

) => {

    const res = await api.get(

        "/chat/search",

        {

            params: {

                ownerType,

                ownerId,

                q

            }

        }

    );

    return res.data.chats;

};