import os

from pathlib import Path
from functools import lru_cache

import torch

from huggingface_hub import snapshot_download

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

REQUIRED_MODEL_FILES = [
    "config.json",
    "model.safetensors",
    "tokenizer.json",
    "tokenizer_config.json",
]


def resolve_model_path() -> Path:

    model_repo_id = os.getenv(
        "MODEL_REPO_ID", ""
    ).strip()

    model_revision = os.getenv(
        "MODEL_REVISION", ""
    ).strip()

    # Production: Hugging Face Model Hub
    if model_repo_id:

        print(
            f"Downloading model from Hugging Face: "
            f"{model_repo_id}"
        )

        downloaded_path = snapshot_download(
            repo_id=model_repo_id,
            revision=model_revision or None,
            token=os.getenv("HF_TOKEN") or None,
            allow_patterns=REQUIRED_MODEL_FILES,
        )

        resolved_path = Path(downloaded_path)

    # Local Development
    else:

        print("Using local model directory")

        resolved_path = MODEL_PATH

    # Validate model directory
    if not resolved_path.is_dir():

        raise FileNotFoundError(
            f"Model directory not found: {resolved_path}"
        )

    # Validate required model files
    missing_files = [
        filename
        for filename in REQUIRED_MODEL_FILES
        if not (resolved_path / filename).is_file()
    ]

    if missing_files:

        raise FileNotFoundError(
            f"Missing model files: {missing_files}"
        )

    return resolved_path


@lru_cache(maxsize=1)
def load_model():

    resolved_path = resolve_model_path()

    print(f"Loading model from: {resolved_path}")

    tokenizer = AutoTokenizer.from_pretrained(
        str(resolved_path),
        local_files_only=True,
    )

    model = AutoModelForSequenceClassification.from_pretrained(
        str(resolved_path),
        local_files_only=True,
    )

    model.to(DEVICE)

    model.eval()

    # Validate sentiment labels
    if model.config.num_labels != len(LABEL_MAP):

        raise ValueError(
            "Unexpected number of sentiment labels"
        )

    # Validate target markers
    vocabulary = tokenizer.get_vocab()

    for marker in ["[TGT]", "[/TGT]"]:

        if marker not in vocabulary:

            raise ValueError(
                f"Missing target marker: {marker}"
            )

    # Validate tokenizer and model embeddings
    embedding_size = (
        model.get_input_embeddings().num_embeddings
    )

    if len(tokenizer) != embedding_size:

        raise ValueError(
            "Tokenizer vocabulary size does not "
            "match model embedding size"
        )

    print("Model loaded successfully")
    print(f"Device: {DEVICE}")
    print(f"Architecture: {model.config.model_type}")
    print(f"Number of labels: {model.config.num_labels}")
    print(f"Vocabulary size: {len(tokenizer)}")

    return tokenizer, model