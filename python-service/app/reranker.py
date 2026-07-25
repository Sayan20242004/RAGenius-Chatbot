from sentence_transformers import CrossEncoder

model = CrossEncoder(
    "cross-encoder/ms-marco-MiniLM-L-6-v2"
)


def rerank(query, results, top_k=3):

    pairs = []

    for result in results:
        pairs.append([query, result["document"]])

    scores = model.predict(pairs)

    ranked = sorted(
        zip(scores, results),
        reverse=True,
        key=lambda x: x[0]
    )

    return [
        result
        for _, result in ranked[:top_k]
    ]