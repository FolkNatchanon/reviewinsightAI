from functools import lru_cache

from sentence_transformers import SentenceTransformer


MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

DEVICE = "cpu"


@lru_cache(maxsize=1)
def load_semantic_model():

    model = SentenceTransformer(
        MODEL_NAME,
        device=DEVICE
    )

    return model


def encode_texts(texts: list[str]):

    model = load_semantic_model()

    embeddings = model.encode(
        texts,
        convert_to_numpy=True,
        normalize_embeddings=True,
        show_progress_bar=False
    )

    return embeddings