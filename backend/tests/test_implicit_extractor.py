from core.implicit_extractor import extract_all_aspects


test_reviews = [
    "We waited for 45 minutes.",

    "We waited for ages.",

    "It cost me a fortune.",

    "It was worth every penny.",

    "Every bite was delicious.",

    "We could barely hear each other.",

    "It was difficult to chew.",

    "It was served cold.",

    "I was still hungry after eating.",

    "There was nowhere to sit.",

    "The food was delicious but we waited for 45 minutes.",

    "The service was excellent but it cost me a fortune.",

    "The food was cold but it was worth every penny.",

    "The service was slow and we waited for 45 minutes.",

    "The pizza was delicious.",

    "We waited for 2 hours but every bite was delicious.",

    "I will definitely come back again.",

    "I had a wonderful experience."
]


for index, review in enumerate(
    test_reviews,
    start=1
):

    aspects = extract_all_aspects(review)

    print("=" * 70)
    print(f"TEST {index}")
    print(f"Review: {review}")

    if not aspects:

        print("No aspects detected.")
        continue

    for aspect in aspects:

        start = aspect["start"]
        end = aspect["end"]

        offset_valid = (
            review[start:end]
            == aspect["target"]
        )

        print(f"\nTarget: {aspect['target']}")

        print(
            f"Category: {aspect['category']}"
        )

        print(
            f"Subcategory: {aspect['subcategory']}"
        )

        print(
            f"Aspect Type: {aspect['aspectType']}"
        )

        print(
            f"Offsets: {start} - {end}"
        )

        print(
            f"Offset Valid: {offset_valid}"
        )

        assert offset_valid, "Invalid aspect offsets"