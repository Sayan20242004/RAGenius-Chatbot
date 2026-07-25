import chromadb

client = chromadb.PersistentClient(
    path="./chroma_db"
)

collection = client.get_or_create_collection(
    name="documents"
)


# =====================================================
# Store embeddings
# =====================================================

def store_embeddings(
    chat_id,
    document_id,
    document_name,
    chunks,
    embeddings,
    page_numbers
):

    ids = []
    metadatas = []

    for i in range(len(chunks)):

        ids.append(f"{document_id}_{i}")

        metadatas.append({

            "chatId": chat_id,
            "documentId": document_id,
            "documentName": document_name,
            "documentPath": f"/uploads/{document_name}",
            "pageNumber": page_numbers[i],
            "chunkId": f"{document_id}_{i}",
            "chunkIndex": i,
            "snippet": chunks[i][:350]

        })

    collection.add(

        ids=ids,
        documents=chunks,
        embeddings=embeddings,
        metadatas=metadatas

    )


# =====================================================
# Vector Search
# =====================================================

def search_chunks(

    query_embedding,
    chat_id,
    document_ids=None,
    top_k=12

):

    # --------------------------------------------------
    # Search all documents
    # --------------------------------------------------

    if not document_ids or len(document_ids) == 0:

        return collection.query(

            query_embeddings=[query_embedding],
            n_results=top_k,

            where={
                "chatId": chat_id
            }

        )

    print("Requested document IDs:", document_ids)

    all_documents = []
    all_metadatas = []
    all_distances = []
    all_ids = []

    # --------------------------------------------------
    # Search each selected document
    # --------------------------------------------------

    for document_id in document_ids:

        result = collection.query(

            query_embeddings=[query_embedding],
            n_results=top_k,

            where={

                "$and": [

                    {
                        "chatId": chat_id
                    },

                    {
                        "documentId": document_id
                    }

                ]

            }

        )

        if (
            len(result["documents"]) > 0
            and len(result["documents"][0]) > 0
        ):

            print(
                f"{document_id} -> {len(result['documents'][0])} chunks"
            )

            all_documents.extend(result["documents"][0])
            all_metadatas.extend(result["metadatas"][0])
            all_distances.extend(result["distances"][0])
            all_ids.extend(result["ids"][0])

    # --------------------------------------------------
    # Nothing found
    # --------------------------------------------------

    if len(all_documents) == 0:

        return {

            "documents": [[]],
            "metadatas": [[]],
            "distances": [[]],
            "ids": [[]]

        }

    # --------------------------------------------------
    # Sort by similarity
    # --------------------------------------------------

    combined = list(

        zip(

            all_distances,
            all_documents,
            all_metadatas,
            all_ids

        )

    )

    combined.sort(key=lambda x: x[0])

    combined = combined[:top_k]

    print("\nReturned Documents:")

    for _, _, meta, _ in combined:

        print(
            meta["documentName"],
            meta["documentId"]
        )

    return {

        "documents": [
            [x[1] for x in combined]
        ],

        "metadatas": [
            [x[2] for x in combined]
        ],

        "distances": [
            [x[0] for x in combined]
        ],

        "ids": [
            [x[3] for x in combined]
        ]

    }


# =====================================================
# Return ALL chunks of selected document(s)
# =====================================================

def get_all_chunks(chat_id, document_ids=None):

    if document_ids and len(document_ids) > 0:

        all_documents = []
        all_metadatas = []

        for document_id in document_ids:

            result = collection.get(

                where={

                    "$and": [

                        {
                            "chatId": chat_id
                        },

                        {
                            "documentId": document_id
                        }

                    ]

                },

                include=["documents", "metadatas"]

            )

            if result["documents"]:

                all_documents.extend(result["documents"])
                all_metadatas.extend(result["metadatas"])

        return {

            "documents": all_documents,
            "metadatas": all_metadatas

        }

    # --------------------------------------------------
    # Return all documents
    # --------------------------------------------------

    result = collection.get(

        where={
            "chatId": chat_id
        },

        include=["documents", "metadatas"]

    )

    return {

        "documents": result["documents"],
        "metadatas": result["metadatas"]

    }