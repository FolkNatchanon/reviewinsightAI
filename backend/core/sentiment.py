import torch

from core.model_loader import (
    load_model,
    DEVICE,
    MAX_LENGTH,
    LABEL_MAP,
)


def mark_target(review: str, start: int, end: int) -> str:
    if not 0 <= start < end <= len(review):
        raise ValueError("Invalid target position")

    return (
        review[:start]
        + " [TGT] "
        + review[start:end]
        + " [/TGT] "
        + review[end:]
    )


def predict_sentiment(
    review: str,
    start: int,
    end: int,
) -> dict:

    tokenizer, model = load_model()

    marked_review = mark_target(review, start, end)

    inputs = tokenizer(
        marked_review,
        return_tensors="pt",
        truncation=True,
        max_length=MAX_LENGTH,
        padding="max_length",
    )

    token_ids = inputs["input_ids"][0].tolist()

    for marker in ["[TGT]", "[/TGT]"]:
        marker_id = tokenizer.convert_tokens_to_ids(marker)

        if marker_id not in token_ids:
            raise ValueError(
                "Target was truncated. Please use a shorter review."
            )

    inputs = {
        key: value.to(DEVICE)
        for key, value in inputs.items()
    }

    with torch.inference_mode():
        outputs = model(**inputs)

        probabilities = torch.softmax(
            outputs.logits,
            dim=-1,
        )[0]

    predicted_id = int(torch.argmax(probabilities).item())

    return {
        "target": review[start:end],
        "start": start,
        "end": end,
        "sentiment": LABEL_MAP[predicted_id],
        "confidence": float(probabilities[predicted_id].item()),
        "probabilities": {
            LABEL_MAP[i]: float(probabilities[i].item())
            for i in LABEL_MAP
        },
    }