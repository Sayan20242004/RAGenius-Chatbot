import { useEffect, useState } from "react";

import * as chatService from "../services/chat.service";

import type { Chat } from "../types/chat";

export default function useChat(

    ownerType: "guest" | "user",

    ownerId: string

) {

    const [chats, setChats] =

        useState<Chat[]>([]);

    useEffect(() => {

         if (!ownerId) return;

        loadChats();

    }, [ownerId]);

    const loadChats = async () => {

        const data =

            await chatService.getChats(

                ownerType,

                ownerId

            );

        setChats(data);

    };

    return {

    chats,

    setChats,

    loadChats,

    createChat: async () => {

    const chat =
        await chatService.createChat(
            ownerType,
            ownerId
        );

    console.log("Created chat:", chat);

    await loadChats();

    console.log("Chats reloaded");

    return chat;

}  

};

}