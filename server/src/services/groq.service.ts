import Groq from "groq-sdk";
import { env } from "../config/env";

const groq = new Groq({
    apiKey: env.GROQ_API_KEY
});

export const askGroq = async (
    conversation: string,
    question: string,
    chunks: string[]
): Promise<{
    found: boolean;
    answer: string;
}> => {

    //const context = chunks.join("\n\n");

    const prompt = `
You are an AI assistant answering questions from uploaded documents.

The rewritten standalone question has already resolved any follow-up references.

Your task is to determine whether the retrieved context contains enough information to answer the user's question.

Use ONLY the retrieved context.

Do NOT use outside knowledge.

If the retrieved context contains enough information, return ONLY valid JSON in this format:

{
  "found": true,
  "answer": "your answer here"
}

If the retrieved context does NOT contain enough information, return ONLY valid JSON in this format:

{
  "found": false,
  "answer": ""
}

Do not return markdown.

Do not explain.

Return ONLY the JSON object.

-------------------------
Conversation History
-------------------------

${conversation}

-------------------------
Retrieved Context
-------------------------

${chunks
    .map(
        (chunk, index) =>
`Context ${index + 1}
----------------
${chunk}`
    )
    .join("\n\n")}

-------------------------
Current Question
-------------------------

${question}
`;
console.log("PROMPT:");
console.log(prompt);
   const completion =
    await groq.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        response_format: {
            type: "json_object"
        },

        messages: [
            {
                role: "user",
                content: prompt
            }
        ],

        temperature: 0

    });
        const content = completion.choices[0].message.content!;

console.log("GROQ RESPONSE:");
console.log(content);

return JSON.parse(content);
};

export const rewriteQuestion = async (

    conversation: string,

    question: string

) => {

    const prompt = `
You are helping a Retrieval-Augmented Generation (RAG) system.

Conversation:
${conversation}

User's latest question:
${question}

First determine whether the latest question depends on the previous conversation.

Examples:

Independent:
"What is TCP?"
"Explain CIA Triad."
"What is Software Reuse?"

Continuation:
"What are its advantages?"
"Explain the second one."
"Can you give an example?"
"What about disadvantages?"

Rules:

If the question is already complete and understandable,
return it EXACTLY as written.

Do NOT improve it.
Do NOT add words.
Do NOT expand it.

Only rewrite if it contains pronouns or references like:

it
they
them
that
those
these
its
their
former
latter
second one
third one
advantages
disadvantages
example
explain more
continue

Return ONLY the final question.
`;

    const completion = await groq.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        temperature: 0,

        messages: [

            {

                role: "system",

                content: prompt

            }

        ]

    });

    return completion.choices[0].message.content?.trim() || question;

};

export const askGeneral = async (
    conversation: string,
    question: string
) => {

    const prompt = `
You are a helpful AI assistant.

Use the conversation history if needed.

Answer the user's question using your general knowledge.

Conversation:
${conversation}

Question:
${question}
`;

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],

            temperature: 0.2

        });

    return completion.choices[0].message.content!;
};

export const generateChatTitle = async (
    question: string
): Promise<string> => {

    const prompt = `
Generate a short title (maximum 5 words) for this conversation.

Return ONLY the title.

Question:
${question}
`;

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],

            temperature: 0
        });

    return completion.choices[0].message.content!.trim();
};

// =====================================================
// Generate Document Summary
// =====================================================

export const generateDocumentSummary = async (

    text: string

): Promise<{

    summary: string;

    keywords: string[];

}> => {

    const prompt = `
You are given the extracted text of a PDF.

Generate

1. A concise summary (maximum 120 words)

2. 15 important keywords

Return ONLY valid JSON.

Example:

{
    "summary":"...",

    "keywords":[
        "...",
        "..."
    ]
}

PDF:

${text.slice(0, 12000)}
`;

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            response_format: {
                type: "json_object"
            },

            messages: [

                {

                    role: "user",

                    content: prompt

                }

            ],

            temperature: 0

        });

    return JSON.parse(
        completion.choices[0].message.content!
    );

};

// =====================================================
// AI Document Router
// =====================================================

// =====================================================
// AI Document Router
// =====================================================

export const selectRelevantDocuments = async (

    question: string,

    documents: {

        _id: string;

        originalName: string;

        summary: string;

        keywords: string[];

    }[]

): Promise<string[]> => {

    const prompt = `
You are an AI document routing assistant.

The user has uploaded multiple PDF documents.

Your task is to determine which documents are most likely to contain the answer.

Rules:

- Use the document summaries and keywords.
- You may choose one document.
- You may choose multiple documents.
- If none seem relevant, return an empty array.
- Return ONLY valid JSON.

Question:

${question}

---------------------------------------

Available Documents:

${documents.map(

(doc, index) =>

`${index + 1}

Document ID:
${doc._id}

Document Name:
${doc.originalName}

Summary:
${doc.summary}

Keywords:
${doc.keywords.join(", ")}

---------------------------------------`

).join("\n")}

Return ONLY JSON.

Example:

{
    "documents":[
        "id1",
        "id2"
    ]
}
`;

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            response_format: {
                type: "json_object"
            },

            messages: [

                {

                    role: "user",

                    content: prompt

                }

            ],

            temperature: 0

        });

    const response = JSON.parse(

        completion.choices[0].message.content!

    );

    return response.documents ?? [];

};

export const processDocumentTask = async (

    task: string,

    conversation: string,

    question: string,

    chunks: string[],

    documentContext: any

): Promise<{

    answer: string;

}> => {

    let instruction = "";

    switch (task) {

        case "resume_review":

            instruction = `
Review the resume.

Give:

• Overall Score

• ATS Score

• Strengths

• Weaknesses

• Missing Skills

• Missing Sections

• Readability

• Formatting

• Suggestions
`;

            break;

        case "resume_generate":

            instruction = `
You are a senior technical recruiter and ATS resume writer.

Your task is to completely rewrite the uploaded resume.

IMPORTANT:

- Do NOT summarize.
- Do NOT review.
- Do NOT critique.
- Do NOT explain.
- Do NOT return markdown headings like "Summary" of the document.
- Produce a REAL resume.

Requirements:

• Keep every project.
• Keep every internship.
• Keep every certification.
• Keep every achievement.
• Improve wording.
• Rewrite weak bullets into strong impact-oriented bullets.
• Optimize for ATS.
• Improve formatting.
• Use powerful action verbs.
• Make the resume recruiter-ready.

Do NOT invent experience.

Return ONLY the final resume.

Nothing else.
`;

            break;

        case "resume_tailor":

            instruction = `
Tailor the uploaded resume according to the user's instructions.

If the user specifies a company or role, optimize the resume accordingly.

Do not invent experience.

Only rewrite existing information.

Improve ATS compatibility.
`;

            break;

        case "coverletter_review":

            instruction = `
Review the uploaded cover letter.

Provide:

Strengths

Weaknesses

Suggestions

Professional Tone

Grammar

Formatting
`;

            break;

        case "coverletter_generate":

            instruction = `
Generate a professional cover letter using the uploaded resume and the user's instructions.
`;

            break;

        case "paper_review":

            instruction = `
Review the uploaded research paper.

Discuss:

Novelty

Strengths

Weaknesses

Possible Improvements

Writing Quality
`;

            break;

        case "paper_summary":

            instruction = `
Summarize the uploaded research paper.
`;

            break;

        default:

            instruction = `
Answer using ONLY the uploaded document.
`;

    }

console.log("TOTAL CHUNKS:", chunks.length);

console.log(
    chunks.join("\n\n")
);
    const prompt = `
You are an expert document assistant.

${instruction}

-------------------------------------
Resolved Document Context
-------------------------------------

Operation:
${documentContext.operation}

Section:
${documentContext.section ?? "Entire Document"}

Source Documents:
${documentContext.sourceDocuments.join(", ") || "None"}

Target Documents:
${documentContext.targetDocuments.join(", ") || "None"}

Rules:

- If a section is specified, modify ONLY that section.
- Never rewrite the entire resume unless explicitly requested.
- If source and target documents are provided, copy/merge only the requested content from the source into the target.
- Use the resolved document names instead of guessing from the user's wording.

-------------------------------------
Uploaded Document(s)
-------------------------------------

${chunks.join("\n\n")}

-------------------------------------
User Request
-------------------------------------

${question}
`;

console.log("==================================");
console.log("TASK:", task);
console.log("PROMPT:");
console.log(prompt);
console.log("==================================");

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [

                {

                    role: "user",

                    content: prompt

                }

            ],

            temperature: 0.2

        });

        console.log("GROQ RESPONSE:");
console.log(completion.choices[0].message.content);

    return {

        answer:
            completion.choices[0].message.content!

    };

};
export const detectDocumentTask = async (

    question: string

): Promise<string> => {

    const prompt = `
You are an intent classifier.

Classify the user's request into ONE of the following tasks.

resume_review
resume_generate
resume_tailor
coverletter_review
coverletter_generate
sop_review
sop_generate
paper_review
paper_summary
general_document

Examples:

"Score my resume"
-> resume_review

"Review my CV"
-> resume_review

"Improve my resume"
-> resume_generate

"Rewrite my resume"
-> resume_generate

"Generate an ATS friendly resume"
-> resume_generate

"Tailor my resume for Google"
-> resume_tailor

"Generate cover letter"
-> coverletter_generate

"Review my cover letter"
-> coverletter_review

Return ONLY JSON.

{
    "task":"resume_generate"
}

Question:

${question}
`;

    const completion =
        await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            response_format: {
                type: "json_object"
            },

            messages: [

                {
                    role: "user",
                    content: prompt
                }

            ],

            temperature: 0

        });

    return JSON.parse(
        completion.choices[0].message.content!
    ).task;

};