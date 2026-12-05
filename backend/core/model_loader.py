from pathlib import Path
from functools import lru_cache

import torch
from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification,
)

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "model"

DEVICE = torch.device("cpu")
MAX_LENGTH = 128

LABEL_MAP = {
    0: "negative",
    1: "neutral",
    2: "positive",
}


@lru_cache(maxsize=1)
def load_model():
    print(f"Loading model from: {MODEL_PATH}")

    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model directory not found: {MODEL_PATH}"
        )

    tokenizer = AutoTokenizer.from_pretrained(
        str(MODEL_PATH),
        local_files_only=True,
    )

    model = AutoModelForSequenceClassification.from_pretrained(
        str(MODEL_PATH),
        local_files_only=True,
    )

    model.to(DEVICE)
    model.eval()

    if model.config.num_labels != len(LABEL_MAP):
        raise ValueError("Unexpected number of sentiment labels")

    for marker in ["[TGT]", "[/TGT]"]:
        if marker not in tokenizer.get_vocab():
            raise ValueError(f"Missing target marker: {marker}")

    print("Model loaded successfully")
    print(f"Device: {DEVICE}")
    print(f"Architecture: {model.config.model_type}")
    print(f"Number of labels: {model.config.num_labels}")

    return tokenizer, model