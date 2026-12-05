from core.aspect_extractor import extract_aspects
from core.context_categorizer import refine_aspects


test_reviews = [
    "The food was cold, but the service was excellent.",

    "The chicken was undercooked.",

    "The pizza was delicious.",

    "The service was slow.",

    "The atmosphere was noisy.",

    "The food was fresh.",

    "The staff were friendly.",

    "The parking lot was spacious.",

    "The food was delicious, but the service was slow.",

    "The food was cold but the pizza was delicious.",

    "The food was cold and delicious.",

    "The food was amazing.",

    "I will definitely come back again."
]


for index, review in enumerate(test_reviews, start=1):

    original = extract_aspects(review)

    refined = refine_aspects(
        review,
        original
    )

    print("=" * 70)
    print(f"TEST {index}")
    print(f"Review: {review}")

    if not original:
        print("No aspects detected.")
        continue

    for before, after in zip(original, refined):

        print(
            f"\nTarget: {before['target']}"
        )

        print(
            f"Before: "
            f"{before['category']} / "
            f"{before['subcategory']}"
        )

        print(
            f"After:  "
            f"{after['category']} / "
            f"{after['subcategory']}"
        )

        changed = (
            before["subcategory"]
            != after["subcategory"]
        )

        print(
            f"Changed: {changed}"
        )