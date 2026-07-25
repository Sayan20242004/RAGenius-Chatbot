from sentence_transformers import SentenceTransformer

model = SentenceTransformer(
    "BAAI/bge-small-en-v1.5"
)


def generate_embeddings(chunks):

    embeddings = model.encode(
        chunks,
        normalize_embeddings=True
    )

    return embeddings.tolist()

def generate_query_embedding(
    query: str
):

    embedding = model.encode(

        query,

        normalize_embeddings=True

    )

    return embedding.tolist()