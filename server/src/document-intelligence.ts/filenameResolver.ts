import { UploadedDocument } from "./types";

export function resolveByFilename(

    question: string,

    documents: UploadedDocument[]

): UploadedDocument[] {

    const q = question.toLowerCase();

    const matches: UploadedDocument[] = [];

    for (const document of documents) {

        const filename = document.name.toLowerCase();

        const withoutExtension = filename.replace(/\.[^/.]+$/, "");

        if (

            q.includes(filename)

            ||

            q.includes(withoutExtension)

        ) {

            matches.push(document);

        }

    }

    return matches;

}