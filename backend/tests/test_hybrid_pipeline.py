from collections import Counter

from core.hybrid_pipeline import (
    extract_and_categorize
)


test_reviews = [

    "The food was cold.",

    "The chicken was undercooked.",

    "The chicken was rubbery.",

    "The service was sluggish.",

    "The staff were friendly.",

    "The food was amazing.",

    "The service was excellent.",

    "The food was cold and delicious.",

    "We waited for 45 minutes.",

    "It was worth every penny.",

    "We could barely hear each other.",

    "The food was delicious but we waited for 45 minutes.",

    "The food was cold but the pizza was delicious.",

    "The steak was difficult to chew.",

    "The service was slow and we waited for 45 minutes.",

    "The parking lot was spacious.",

    "The food was freezing but the staff were rude.",

    "We waited for 2 hours but every bite was delicious.",

    "The atmosphere was pleasant.",

    "I will definitely come back again."
]


method_counter = Counter()
type_counter = Counter()
category_counter = Counter()

total_aspects = 0
matched_reviews = 0
unmatched_reviews = 0


for index, review in enumerate(
    test_reviews,
    start=1
):

    aspects = extract_and_categorize(review)

    print("=" * 70)

    print(f"TEST {index}")

    print(f"Review: {review}")

    if not aspects:

        unmatched_reviews += 1

        print("No aspects detected.")

        continue

    matched_reviews += 1

    for aspect in aspects:

        total_aspects += 1

        method_counter[
            aspect["categorizationMethod"]
        ] += 1

        type_counter[
            aspect["aspectType"]
        ] += 1

        category_counter[
            aspect["category"]
        ] += 1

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
            f"Method: "
            f"{aspect['categorizationMethod']}"
        )

        start = aspect["start"]
        end = aspect["end"]

        assert (
            review[start:end] == aspect["target"]
        ), "Invalid aspect offsets"


print("\n" + "=" * 70)

print("HYBRID PIPELINE SUMMARY")

print("=" * 70)

print(f"Total Reviews: {len(test_reviews)}")

print(f"Matched Reviews: {matched_reviews}")

print(f"Unmatched Reviews: {unmatched_reviews}")

print(f"Total Aspects: {total_aspects}")


print("\nAspect Types:")

for name, count in type_counter.items():

    print(f"  {name}: {count}")


print("\nCategorization Methods:")

for name, count in method_counter.items():

    print(f"  {name}: {count}")


print("\nCategories:")

for name, count in category_counter.items():

    print(f"  {name}: {count}")