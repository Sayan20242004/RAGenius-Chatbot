import { UploadedDocument } from "./types";

export interface ConversationMemory {

    lastSource?: UploadedDocument;

    lastTarget?: UploadedDocument;

    lastSection?: string;

    lastOperation?: string;

}

export function resolveConversationReferences(

    question: string,

    memory: ConversationMemory

): {

    source?: UploadedDocument;

    target?: UploadedDocument;

    section?: string;

    operation?: string;

} {

    const q = question.toLowerCase();

    const result: {

        source?: UploadedDocument;

        target?: UploadedDocument;

        section?: string;

        operation?: string;

    } = {};

    //--------------------------------------
    // Pronouns
    //--------------------------------------

    if (

        q.includes("it")

        ||

        q.includes("this")

        ||

        q.includes("that")

        ||

        q.includes("same")

    ) {

        result.source = memory.lastSource;

    }

    //--------------------------------------

    if (

        q.includes("other")

        ||

        q.includes("another")

    ) {

        result.target = memory.lastTarget;

    }

    //--------------------------------------

    if (

        q.includes("same section")

    ) {

        result.section = memory.lastSection;

    }

    //--------------------------------------

    if (

        q.includes("same operation")

    ) {

        result.operation = memory.lastOperation;

    }

    return result;

}