import { UploadedDocument } from "./types";

export function resolveSemantically(

    question: string,

    documents: UploadedDocument[]

): UploadedDocument[] {

    const q = question.toLowerCase();

    return documents.filter(doc => {

        const aliases = doc.aliases || [];

        return aliases.some(alias =>

            q.includes(alias.toLowerCase())

        );

    });

}