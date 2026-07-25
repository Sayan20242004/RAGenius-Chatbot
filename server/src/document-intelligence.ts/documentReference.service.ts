import {

    UploadedDocument,
    ResolvedDocuments,
    DocumentMatch

} from "./types";

import { resolveOperation } from "./operationResolver";
import { resolveSection } from "./sectionResolver";
import { resolveExtensions } from "./extensionResolver";
import { resolveByFilename } from "./filenameResolver";
import { resolveRelative } from "./relativeResolver";
import { resolveByEntity } from "./entityResolver";
import { resolveByTopic } from "./topicResolver";
import { resolveSemantically } from "./semanticResolver";
import { rankDocuments } from "./documentRanker";

import {

    getConversationMemory,

    saveConversationMemory

} from "./conversationMemory";

import {

    resolveConversationReferences

} from "./conversationResolver";

function uniqueDocuments(

    documents: UploadedDocument[]

): UploadedDocument[] {

    const map = new Map<string, UploadedDocument>();

    documents.forEach(doc => {

        map.set(doc.id, doc);

    });

    return [...map.values()];

}

function filterByExtension(

    docs: UploadedDocument[],

    extensions: string[]

): UploadedDocument[] {

    if (extensions.length === 0) {

        return docs;

    }

    return docs.filter(

        d => extensions.includes(d.extension)

    );

}

export function resolveDocumentReferences(

    chatId: string,

    question: string,

    uploadedDocuments: UploadedDocument[]

): ResolvedDocuments {

    const operation = resolveOperation(question);

    const section = resolveSection(question);

    const requestedExtensions =

        resolveExtensions(question);
    
    const memory = getConversationMemory(chatId);

    const historyReference =

    resolveConversationReferences(

        question,

        memory

    );

    //-------------------------------------------------
    // Collect every possible candidate
    //-------------------------------------------------

    let candidates: UploadedDocument[] = [];

    candidates.push(

        ...resolveByFilename(

            question,

            uploadedDocuments

        )

    );

    candidates.push(

        ...resolveRelative(

            question,

            uploadedDocuments

        )

    );

    candidates.push(

        ...resolveByEntity(

            question,

            uploadedDocuments

        )

    );

    candidates.push(

        ...resolveByTopic(

            question,

            uploadedDocuments

        )

    );

    candidates.push(

        ...resolveSemantically(

            question,

            uploadedDocuments

        )

    );

    candidates = uniqueDocuments(candidates);

    //-------------------------------------------------
    // If nothing matched
    //-------------------------------------------------

    //-------------------------------------------------
// If nothing matched
//-------------------------------------------------

if (

    candidates.length === 0

) {

    if (historyReference.source) {

        candidates.push(historyReference.source);

    }

    if (historyReference.target) {

        candidates.push(historyReference.target);

    }

}

if (

    candidates.length === 0

) {

    candidates = [...uploadedDocuments];

}

    //-------------------------------------------------
    // Extension filter
    //-------------------------------------------------

    candidates = filterByExtension(

        candidates,

        requestedExtensions

    );

    //-------------------------------------------------
    // Rank
    //-------------------------------------------------

    const ranked: DocumentMatch[] =

        rankDocuments(

            candidates,

            question

        );

    //-------------------------------------------------
    // No ranking
    //-------------------------------------------------

    if (

        ranked.length === 0

    ) {

        return {

            sourceDocuments: [],

            targetDocuments: [],

            operation,

            section,

            confidence: 0

        };

    }

    //-------------------------------------------------
    // Detect compare operations
    //-------------------------------------------------

    if (

        operation === "compare"

    ) {

        const result = {

        sourceDocuments: ranked

            .slice(0,1)

            .map(r=>r.document),

        targetDocuments: ranked

            .slice(1,2)

            .map(r=>r.document),

        operation,

        section,

        confidence: ranked[0].score

    };

    saveConversationMemory(

        chatId,

        {

            lastSource: result.sourceDocuments[0],

            lastTarget: result.targetDocuments[0],

            lastSection: section,

            lastOperation: operation

        }

    );

    return result;

    }

    //-------------------------------------------------
    // Detect replace / merge / add
    //-------------------------------------------------

    if (

        operation==="replace"

        ||

        operation==="merge"

        ||

        operation==="add"

        ||

        operation==="copy"

    ){

       const result = {

        sourceDocuments:

            ranked.length>1

            ? [ranked[0].document]

            : [],

        targetDocuments:

            ranked.length>1

            ? [ranked[1].document]

            : [ranked[0].document],

        operation,

        section,

        confidence:

            ranked[0].score

    };

    saveConversationMemory(

        chatId,

        {

            lastSource: result.sourceDocuments[0],

            lastTarget: result.targetDocuments[0],

            lastSection: section,

            lastOperation: operation

        }

    );

    return result;

    }

    //-------------------------------------------------
    // Review / Score / Generate
    //-------------------------------------------------

    const result = {

    sourceDocuments:[

        ranked[0].document

    ],

    targetDocuments:[],

    operation,

    section,

    confidence:

        ranked[0].score

};

saveConversationMemory(

    chatId,

    {

        lastSource: result.sourceDocuments[0],

        lastTarget: undefined,

        lastSection: section,

        lastOperation: operation

    }

);

return result;
}