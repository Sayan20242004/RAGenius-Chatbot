import { UploadedDocument } from "./types";

export function resolveByEntity(

    question: string,

    documents: UploadedDocument[]

): UploadedDocument[] {

    const q = question.toLowerCase();

    return documents.filter(doc =>

        doc.entities?.some(entity =>

            q.includes(entity.toLowerCase())

        )

    );

}