from core.hybrid_pipeline import extract_and_categorize
from core.sentiment import predict_sentiment

print("Starting Hybrid Sentiment Test...", flush=True)

test_cases = [
    ("We waited for 45 minutes.", ["negative"]),

    ("We waited for ages.", ["negative"]),

    ("It cost me a fortune.", ["negative"]),

    ("It was worth every penny.", ["positive"]),

    ("Every bite was delicious.", ["positive"]),

    ("We could barely hear each other.", ["negative"]),

    ("It was difficult to chew.", ["negative"]),

    ("It was served cold.", ["negative"]),

    ("I was still hungry after eating.", ["negative"]),

    ("There was nowhere to sit.", ["negative"]),

    (
        "The food was delicious but we waited for 45 minutes.",
        ["positive", "negative"]
    ),

    (
        "The food was cold but it was worth every penny.",
        ["negative", "positive"]
    ),

    (
        "We waited for 2 hours but every bite was delicious.",
        ["negative", "positive"]
    ),

    ("The food was amazing.", ["positive"]),

    ("The service was excellent.", ["positive"])
]

stats = {
    "explicit": {"total": 0, "correct": 0},
    "implicit": {"total": 0, "correct": 0}
}

errors = 0
extraction_mismatches = 0

for index, (review, expected_labels) in enumerate(
    test_cases,
    start=1
):

    print("=" * 70)
    print(f"TEST {index}", flush=True)
    print(f"Review: {review}", flush=True)

    aspects = extract_and_categorize(review)

    if len(aspects) != len(expected_labels):

        extraction_mismatches += 1

        print("Aspect count mismatch.")
        print(f"Expected: {len(expected_labels)}")
        print(f"Detected: {len(aspects)}")

        continue

    for aspect, expected in zip(aspects, expected_labels):

        aspect_type = aspect["aspectType"]

        stats[aspect_type]["total"] += 1

        try:

            prediction = predict_sentiment(
                review=review,
                start=aspect["start"],
                end=aspect["end"]
            )

            predicted = prediction["sentiment"]

            correct = predicted == expected

            if correct:
                stats[aspect_type]["correct"] += 1

            print(f"\nTarget: {aspect['target']}")

            print(f"Aspect Type: {aspect_type}")

            print(
                f"Category: {aspect['category']} / "
                f"{aspect['subcategory']}"
            )

            print(
                f"Method: "
                f"{aspect['categorizationMethod']}"
            )

            print(f"Expected: {expected}")

            print(f"Predicted: {predicted}")

            print(
                f"Confidence: "
                f"{prediction['confidence']:.2%}"
            )

            print(
                f"Probabilities: "
                f"{prediction['probabilities']}"
            )

            print(
                f"Result: {'PASS' if correct else 'FAIL'}"
            )

        except Exception as error:

            errors += 1

            print(f"Prediction Error: {error}")


print("\n" + "=" * 70)
print("HYBRID SENTIMENT TEST SUMMARY")
print("=" * 70)

total = sum(item["total"] for item in stats.values())
correct = sum(item["correct"] for item in stats.values())

print(f"Total Reviews: {len(test_cases)}")
print(f"Total Evaluated Aspects: {total}")
print(f"Correct Predictions: {correct}")
print(f"Incorrect or Failed Predictions: {total - correct}")
print(f"Prediction Errors: {errors}")
print(f"Extraction Mismatches: {extraction_mismatches}")

if total:
    print(f"Overall Accuracy: {correct / total:.2%}")

for aspect_type, result in stats.items():

    print(f"\n{aspect_type.upper()} ASPECTS")

    print(f"Total: {result['total']}")
    print(f"Correct: {result['correct']}")

    if result["total"]:

        accuracy = (
            result["correct"] / result["total"]
        )

        print(f"Accuracy: {accuracy:.2%}")