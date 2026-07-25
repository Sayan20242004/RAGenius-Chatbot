import { useEffect, useState } from "react";

import * as messageService from "../services/message.service";

import type { Message } from "../types/message";

export default function useMessages(

    chatId: string

) {

    const [messages, setMessages] =

        useState<Message[]>([]);

    useEffect(() => {
    console.log("messages state changed");
    console.log(messages);
}, [messages]);

useEffect(() => {

    console.log("useMessages MOUNTED");

    return () => {

        console.log("useMessages UNMOUNTED");

    };

}, []);

    const [loading, setLoading] =

        useState(false);

    const loadMessages = async () => {

        console.log("loadMessages()");
    console.log("chatId =", chatId);


    if (!chatId) {
        setMessages([]);
        return;
    }

    const data = await messageService.getMessages(chatId);

     console.log("loadMessages received", data);

    setMessages(data);
};

    useEffect(() => {

    console.log("useEffect(chatId) fired");
    console.log("chatId =", chatId);

    if (!chatId) {

        console.log("chatId empty -> clearing messages");

        setMessages([]);

        return;
    }

    console.log("Loading messages for", chatId);

    loadMessages();

}, [chatId]);

useEffect(() => {

    console.log("useMessages MOUNTED");

    return () => {

        console.log("useMessages UNMOUNTED");

    };

}, []);
   const askQuestion = async (

    chatId: string,

    question: string,

    attachments: any[] = []

) => {

    console.log("HOOK ATTACHMENTS");
console.log(attachments);

    setLoading(true);

    const response =

        await messageService.askQuestion(

            chatId,

            question,

            attachments

        );

    const data = await messageService.getMessages(chatId);

    console.log("Messages received:", data);

    setMessages(data);

    console.log("Called setMessages");


    setLoading(false);

    return response;

};

    return {

        messages,

        loading,

        askQuestion,

        loadMessages

    };

}