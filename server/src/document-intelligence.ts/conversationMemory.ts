import { ConversationMemory } from "./conversationResolver";

const memory = new Map<string, ConversationMemory>();

export function getConversationMemory(

    chatId: string

): ConversationMemory {

    if (!memory.has(chatId)) {

        memory.set(chatId, {});

    }

    return memory.get(chatId)!;

}

export function saveConversationMemory(

    chatId: string,

    newMemory: ConversationMemory

) {

    memory.set(chatId, {

        ...memory.get(chatId),

        ...newMemory

    });

}   