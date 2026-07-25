import { UploadedDocument } from "./types";

export function resolveByTopic(

    question: string,

    documents: UploadedDocument[]

): UploadedDocument[] {

    const q = question.toLowerCase();

    return documents.filter(doc =>

        doc.topics?.some(topic =>

            q.includes(topic.toLowerCase())

        )

    );

}