from rank_bm25 import BM25Okapi


def bm25_search(
    chunks,
    metadatas,
    query,
    top_k=5
):

    # No documents available
    if not chunks:
        return []

    tokenized_docs = [
        chunk.lower().split()
        for chunk in chunks
    ]

    bm25 = BM25Okapi(tokenized_docs)

    scores = bm25.get_scores(
        query.lower().split()
    )

    ranked = sorted(

        zip(
            scores,
            chunks,
            metadatas
        ),

        reverse=True,

        key=lambda x: x[0]

    )

    results = []

    for score, chunk, metadata in ranked[:top_k]:

        results.append({

            "score": float(score),

            "document": chunk,

            "metadata": metadata

        })

    return results