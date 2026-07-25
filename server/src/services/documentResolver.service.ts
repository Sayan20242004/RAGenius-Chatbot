export const resolveDocuments = async (

    question: string,

    documents: any[],

    history: any[]

) => {

    const docs = [...documents].sort(

        (a, b) =>

            new Date(b.createdAt).getTime() -

            new Date(a.createdAt).getTime()

    );

    if (!docs.length) return [];

    const q = question.toLowerCase();

    const assistantDocs =
        docs.filter(d => d.uploadedBy === "assistant");

    const userDocs =
        docs.filter(d => d.uploadedBy === "user");

    // Generated documents

    if (

        q.includes("generated") ||

        q.includes("last pdf") ||

        q.includes("generated pdf") ||

        q.includes("last generated") ||

        q.includes("generated earlier") ||

        q.includes("resume you generated")

    ) {

        return assistantDocs.length
            ? [assistantDocs[0]]
            : [];

    }

    // Uploaded documents

    if (

        q.includes("uploaded") ||

        q.includes("my pdf")

    ) {

        return userDocs;

    }

    // Filename match

    for (const doc of docs) {

        if (

            q.includes(doc.originalName.toLowerCase())

        ) {

            return [doc];

        }

    }

    // Keyword match

    const matched = docs.filter(doc =>

        (doc.keywords ?? []).some((k: string) =>

            q.includes(k.toLowerCase())

        )

    );

    if (matched.length)

        return matched;

    // Default → latest document

    return [docs[0]];

};