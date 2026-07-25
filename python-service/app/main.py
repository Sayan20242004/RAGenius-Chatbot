from fastapi import FastAPI
from pydantic import BaseModel

from app.pdf import extract_text
from app.chunk import split_text
from app.embedding import (
    generate_embeddings,
    generate_query_embedding,
)

from app.chroma import (
    store_embeddings,
    search_chunks,
    get_all_chunks,
)

from app.bm25 import bm25_search
from app.reranker import rerank

import requests
import tempfile
import os

app = FastAPI(
    title="RAGenius Python Service"
)


# =====================================================
# Request Models
# =====================================================

class PDFRequest(BaseModel):
    path: str


class EmbedRequest(BaseModel):
    chatId: str
    documentId: str
    documentName: str
    cloudinaryUrl: str


class SearchRequest(BaseModel):
    chatId: str
    question: str
    documentIds: list[str] | None = None


class DocumentChunksRequest(BaseModel):
    chatId: str
    documentIds: list[str]


# =====================================================
# Health Routes
# =====================================================

@app.get("/python/")
def home():
    return {
        "success": True,
        "message": "Python Service Running 🚀"
    }


@app.get("/python/health")
def health():
    return {
        "status": "healthy"
    }


# =====================================================
# Extract PDF
# =====================================================

@app.post("/python/extract")
def extract(req: PDFRequest):

    data = extract_text(req.path)

    chunks = split_text(data["text"])

    return {
        "pageCount": data["pageCount"],
        "chunkCount": len(chunks),
        "chunks": chunks,
    }


# =====================================================
# Embed + Store
# =====================================================

@app.post("/python/embed")
def embed(req: EmbedRequest):

    response = requests.get(req.cloudinaryUrl)
    response.raise_for_status()

    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp:
        temp.write(response.content)
        temp_path = temp.name

    try:

        data = extract_text(temp_path)

        print("TOTAL TEXT LENGTH:", len(data["text"]))
        print(data["text"])

        all_chunks = []
        all_page_numbers = []

        for page in data["pages"]:

            page_chunks = split_text(page["text"])

            all_chunks.extend(page_chunks)

            all_page_numbers.extend(
                [page["pageNumber"]] * len(page_chunks)
            )

        embeddings = generate_embeddings(all_chunks)

        store_embeddings(
            req.chatId,
            req.documentId,
            req.documentName,
            all_chunks,
            embeddings,
            all_page_numbers,
        )

        return {
            "success": True,
            "pageCount": data["pageCount"],
            "chunkCount": len(all_chunks),
            "text": data["text"]
        }

    finally:

        if os.path.exists(temp_path):
            os.remove(temp_path)


# =====================================================
# Hybrid Search + Re-ranking
# =====================================================

@app.post("/python/search")
def search(req: SearchRequest):

    query_embedding = generate_query_embedding(
        req.question
    )

    vector_results = search_chunks(
        query_embedding,
        req.chatId,
        req.documentIds
    )

    all_chunks = get_all_chunks(
        req.chatId,
        req.documentIds
    )

    if len(all_chunks["documents"]) == 0:

        return {
            "documents": [],
            "metadatas": []
        }

    bm25_results = bm25_search(

        all_chunks["documents"],
        all_chunks["metadatas"],
        req.question,
        top_k=5

    )

    vector_documents = vector_results.get(
        "documents", []
    )

    vector_metadatas = vector_results.get(
        "metadatas", []
    )

    if (
        vector_documents
        and isinstance(vector_documents[0], list)
    ):

        vector_documents = vector_documents[0]
        vector_metadatas = vector_metadatas[0]

    merged = []

    for doc, meta in zip(
        vector_documents,
        vector_metadatas
    ):

        merged.append({

            "document": doc,
            "metadata": meta

        })

    for item in bm25_results:

        merged.append({

            "document": item["document"],
            "metadata": item["metadata"]

        })

    unique = {}

    for item in merged:

        unique[item["metadata"]["chunkId"]] = item

    merged = list(unique.values())

    if len(merged) == 0:

        return {

            "documents": [],
            "metadatas": []

        }

    reranked = rerank(

        req.question,

        merged

    )

    return {

        "documents": [

            item["document"]

            for item in reranked

        ],

        "metadatas": [

            item["metadata"]

            for item in reranked

        ]

    }


# =====================================================
# Get Large Portion of Selected Document
# =====================================================

@app.post("/python/document-chunks")
def document_chunks(req: DocumentChunksRequest):

    data = get_all_chunks(

        req.chatId,

        req.documentIds

    )

    documents = data["documents"]

    metadatas = data["metadatas"]

    return {

        "documents": documents,

        "metadatas": metadatas

    }