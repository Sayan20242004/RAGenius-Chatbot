import { UploadedDocument } from "./types";

export function resolveRelative(

    question: string,

    documents: UploadedDocument[]

): UploadedDocument[] {

    const q = question.toLowerCase();

    const sorted = [...documents].sort(

        (a, b) =>

            new Date(a.uploadedAt).getTime()

            -

            new Date(b.uploadedAt).getTime()

    );

    if (q.includes("latest") || q.includes("current")) {

        return sorted.length

            ? [sorted[sorted.length - 1]]

            : [];

    }

    if (q.includes("previous") || q.includes("earlier") || q.includes("last")) {

        return sorted.length >= 2

            ? [sorted[sorted.length - 2]]

            : [];

    }

    if (q.includes("first")) {

        return sorted.length

            ? [sorted[0]]

            : [];

    }

    if (q.includes("second")) {

        return sorted.length >= 2

            ? [sorted[1]]

            : [];

    }

    if (q.includes("third")) {

        return sorted.length >= 3

            ? [sorted[2]]

            : [];

    }

    return [];

}