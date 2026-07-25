import fs from "fs";
import * as messageRepo from "../repositories/message.repository";
import * as pythonService from "./python.service";
import * as groqService from "./groq.service";
import * as chatRepo from "../repositories/chat.repository";
import * as documentRepo from "../repositories/document.repository";
import * as pdfService from "./pdf.service";
import * as cloudinaryService from "./cloudinary.service";
import { resolveDocuments } from "./documentResolver.service";

export const askQuestion = async (

    chatId: string,

    question: string,

    attachments: any[] = []

) => {

    // -------------------------------------------------
    // Get conversation history
    // -------------------------------------------------

    const history = await messageRepo.getMessages(chatId);

    const recentMessages = history.slice(-6);

    const conversation = recentMessages
        .map((m) => `${m.role}: ${m.content}`)
        .join("\n");

    // -------------------------------------------------
    // Rewrite only continuation questions
    // -------------------------------------------------

    const continuationPattern =
        /\b(it|its|they|them|their|that|those|these|this|former|latter|second|third|advantages|disadvantages|example|examples|explain more|continue)\b/i;

    let standaloneQuestion = question;

    if (continuationPattern.test(question)) {

        standaloneQuestion =
            await groqService.rewriteQuestion(

                conversation,

                question

            );

    }

    console.log("Original Question:");
    console.log(question);

    console.log("Standalone Question:");
    console.log(standaloneQuestion);

    // -------------------------------------------------
    // Detect document-analysis tasks
    // -------------------------------------------------

    const reviewVerbs = [

        "score",
        "review",
        "evaluate",
        "rate",
        "critique",
        "feedback",
        "improve",
        "optimize",
        "analyse",
        "analyze",

        "compare",
    "merge",
    "replace",
    "copy",
    "add",
    "insert",
    "move",
    "update",
    "rewrite",
    "generate",
    "tailor"

    ];

    const documentObjects = [

        "resume",
        "cv",
        "cover letter",
        "sop",
        "research paper",
        "paper",
        "proposal",
        "report",
        "document",
        "pdf",
        "file"

    ];

    const sectionObjects = [
    "experience",
    "work experience",
    "project",
    "projects",
    "education",
    "skills",
    "summary",
    "objective",
    "achievement",
    "certification"
];

    const questionLower = standaloneQuestion.toLowerCase();

    const hasVerb =
        reviewVerbs.some(v => questionLower.includes(v));

    const hasDocument =
    documentObjects.some(d => questionLower.includes(d)) ||
    sectionObjects.some(s => questionLower.includes(s));

    const isDocumentTask =
        hasVerb && hasDocument;

    console.log("Is Document Task:", isDocumentTask);

    // -------------------------------------------------
    // Save user message
    // -------------------------------------------------

    await messageRepo.createMessage({

        chatId,

        role: "user",

        content: question,

        attachments,

        citations: []

    });

    // -------------------------------------------------
    // Load uploaded documents
    // -------------------------------------------------

    const documents =
    await documentRepo.getDocuments(chatId);

const resolvedDocuments =
    await resolveDocuments(
        standaloneQuestion,
        documents,
        history
    );

const selectedDocumentIds =
    resolvedDocuments.map(doc => doc._id.toString());

console.log("Resolved Documents:");
console.log(
    resolvedDocuments.map(d => d.originalName)
);

console.log("Resolved Count:", resolvedDocuments.length);
console.log("Selected Documents:");
console.log(selectedDocumentIds);

    // =================================================
    // WHOLE DOCUMENT ANALYSIS
    // =================================================

    if (

        isDocumentTask &&

        selectedDocumentIds.length > 0

    ) {

        console.log("Loading entire document...");

        const documentData =
            await pythonService.getDocumentChunks(

                chatId,

                selectedDocumentIds

            );

            console.log("DOCUMENTS SENT TO LLM");
            console.log(documentData.documents.join("\n\n"));

        console.log("Chunks Loaded:", documentData.documents.length);

        const task =
    await groqService.detectDocumentTask(
        standaloneQuestion
    );

console.log("Detected Task:", task);
console.log("TEXT SENT TO GROQ:");
console.log(documentData.documents.join("\n\n"));

const result =
    await groqService.processDocumentTask(

        task,

        conversation,

        standaloneQuestion,

        documentData.documents,

        {
    operation: "auto",
    section: null,
    sourceDocuments: resolvedDocuments.map(d => d.originalName),
    targetDocuments: []
}

    );
        /* await messageRepo.createMessage({

            chatId,

            role: "assistant",

            content: result.answer,

            attachments: [],

            citations: documentData.metadatas

        }); */

        // -------------------------------------------------
// If AI generated a document, create PDF
// -------------------------------------------------

let assistantContent = result.answer;

let assistantAttachments: any[] = [];

if (

    task === "resume_generate" ||

    task === "resume_tailor" ||

    task === "coverletter_generate" ||

    task === "sop_generate"

) {

    const pdfPath =
        await pdfService.generatePDF(

            result.answer

            //"Generated_Document.pdf"

        );

        const uploaded =
    await cloudinaryService.uploadGeneratedPDF(
        pdfPath
    );

const generatedDoc =
await documentRepo.createDocument({

    chatId,

    originalName: "Generated_Document.pdf",

    storedName: pdfPath.split("\\").pop()!,

    mimeType: "application/pdf",

    size: fs.statSync(pdfPath).size,

    cloudinaryUrl: uploaded.secure_url,

    cloudinaryPublicId: uploaded.public_id,

    pageCount: 0,

    chunkCount: 0,

    status: "processing",

    uploadedBy: "assistant",

    documentType: "pdf",

    summary: "",

    keywords: []

});

const embedding =
    await pythonService.embedDocument(

        chatId,

        generatedDoc._id.toString(),

        generatedDoc.originalName,

        pdfPath

    );

const summaryData =
    await groqService.generateDocumentSummary(
        embedding.text
    );

await documentRepo.updateDocument(

    generatedDoc._id.toString(),

    {

        status: "ready",

        pageCount: embedding.pageCount,

        chunkCount: embedding.chunkCount,

        summary: summaryData.summary,

        keywords: summaryData.keywords

    }

);

fs.unlinkSync(pdfPath);
    /* const uploaded =
        await cloudinaryService.uploadGeneratedPDF(

            pdfPath

        ); */

    switch (task) {

    case "resume_generate":

        assistantContent = `
✅ Your ATS-friendly resume is ready!

I've completely rewritten and optimized your resume while preserving your original experience, projects, certifications, and achievements.

Improvements made:
• ATS-friendly formatting
• Stronger action-oriented bullet points
• Improved readability
• Better technical skill organization
• Professional recruiter-friendly language

📄 You can download the generated resume below.
`;
        break;

    case "resume_tailor":

        assistantContent = `
✅ Your tailored resume is ready!

I've optimized your resume according to your requested role while keeping all your original experience intact.

Changes include:
• Better ATS keyword matching
• Role-specific emphasis
• Improved project descriptions
• Stronger technical achievements

📄 Download the tailored resume below.
`;
        break;

    case "coverletter_generate":

        assistantContent = `
✅ Your professional cover letter has been generated!

It has been written using the information from your uploaded resume and your request.

📄 Download it below.
`;
        break;

    case "sop_generate":

        assistantContent = `
✅ Your Statement of Purpose has been generated!

I've organized it into a professional format with improved structure and clarity.

📄 Download it below.
`;
        break;

    default:

        assistantContent =
            "Your document has been generated successfully.";

}

    assistantAttachments.push({

        type: "generated",

        documentName: "Generated_Document.pdf",

        cloudinaryUrl: uploaded.secure_url

    });

}

// -------------------------------------------------
// Save assistant message
// -------------------------------------------------

const assistantCitations = (

    task === "resume_generate" ||

    task === "resume_tailor" ||

    task === "coverletter_generate" ||

    task === "sop_generate"

)
    ? []
    : documentData.metadatas;

await messageRepo.createMessage({

    chatId,

    role: "assistant",

    content: assistantContent,

    attachments: assistantAttachments,

    citations: assistantCitations

});
        const chat =
            await chatRepo.getChat(chatId);

        if (chat?.title === "New Chat") {

            const title =
                await groqService.generateChatTitle(question);

            await chatRepo.updateTitle(chatId, title);

        }

       return {

    answer: assistantContent,

    attachments: assistantAttachments,

    citations: assistantCitations,

    source: "documents"

};

    }

    // -------------------------------------------------
    // Hybrid Search
    // -------------------------------------------------

    let searchResult =
        await pythonService.searchDocument(

            chatId,

            standaloneQuestion,

            selectedDocumentIds

        );

    // -------------------------------------------------
    // Fallback -> search all documents
    // -------------------------------------------------

    if (
    !searchResult.documents ||
    searchResult.documents.length === 0 ||
    searchResult.documents[0].length === 0
) {

    console.log("No results. Searching all uploaded documents...");

    searchResult =
        await pythonService.searchDocument(
            chatId,
            standaloneQuestion
        );

}

    console.log("SEARCH RESULT:");
    console.dir(searchResult, { depth: null });

    const chunks =
        searchResult.documents ?? [];

    const metadatas =
        searchResult.metadatas ?? [];

    let answer = "";

    let citations: any[] = [];

    let source = "llm";

    // -------------------------------------------------
    // Generate Answer
    // -------------------------------------------------

    if (chunks.length === 0) {

        answer =
            await groqService.askGeneral(

                conversation,

                standaloneQuestion

            );

    }

    else {

        const result =
            await groqService.askGroq(

                conversation,

                standaloneQuestion,

                chunks

            );

        if (!result.found) {

            answer =
                await groqService.askGeneral(

                    conversation,

                    standaloneQuestion

                );

        }

        else {

            answer = result.answer;

            citations = metadatas;

            source = "documents";

        }

    }

    // -------------------------------------------------
    // Save assistant message
    // -------------------------------------------------

    await messageRepo.createMessage({

        chatId,

        role: "assistant",

        content: answer,

        attachments: [],

        citations

    });

    // -------------------------------------------------
    // Generate title
    // -------------------------------------------------

    const chat =
        await chatRepo.getChat(chatId);

    if (chat?.title === "New Chat") {

        const title =
            await groqService.generateChatTitle(question);

        await chatRepo.updateTitle(chatId, title);

    }

    return {

        answer,

        citations,

        source

    };

};

export const getMessages = async (

    chatId: string

) => {

    return messageRepo.getMessages(chatId);

};