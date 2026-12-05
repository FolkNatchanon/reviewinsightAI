from core.aspect_extractor import extract_aspects

from core.context_categorizer import (
    refine_aspects,
    extract_local_context
)

from core.semantic_categorizer import (
    predict_semantic_category,
    refine_semantic_aspect
)


test_reviews = [
    "The food was freezing.",
    "The chicken was rubbery.",
    "The service was sluggish.",
    "The atmosphere was deafening.",
    "The pizza had an unpleasant flavor.",
    "The food was barely enough to feed one person.",
    "The service took an eternity.",
    "The atmosphere made it difficult to have a conversation.",
    "The food was amazing.",
    "The service was excellent.",
    "The pizza was delicious.",
    "The food was cold but the pizza was delicious.",
    "The food was cold and delicious.",
    "The food was wonderful but the service was sluggish.",
    "I will definitely come back again."
]


test_reviews.extend([
    "The food exceeded my expectations.",

    "The service left a good impression.",

    "The pizza was barely warm.",

    "The steak was difficult to chew.",

    "The service moved at a snail's pace.",

    "The atmosphere was pleasant.",

    "The food had a rich and balanced flavor.",

    "The meal was not enough for an adult.",

    "The atmosphere was so loud that we could barely hear each other.",

    "The chicken was cold and salty.",

    "The food was fantastic but the service took ages.",

    "I had a great experience."
])


for index, review in enumerate(test_reviews, start=1):

    original = extract_aspects(review)

    rule_results = refine_aspects(
        review,
        original
    )

    print("=" * 70)
    print(f"TEST {index}")
    print(f"Review: {review}")

    if not original:
        print("No aspects detected.")
        continue

    for before, rule_result in zip(
        original,
        rule_results
    ):

        semantic_result = refine_semantic_aspect(
            review,
            rule_result
        )

        context = extract_local_context(
            review,
            rule_result["start"],
            rule_result["end"]
        )

        prediction = predict_semantic_category(
            context,
            rule_result["category"]
        )

        print(f"\nTarget: {before['target']}")

        print(f"Context: {context}")

        print(
            f"Dictionary: "
            f"{before['category']} / "
            f"{before['subcategory']}"
        )

        print(
            f"Rules: "
            f"{rule_result['category']} / "
            f"{rule_result['subcategory']}"
        )

        print(
            f"Semantic: "
            f"{semantic_result['category']} / "
            f"{semantic_result['subcategory']}"
        )

        if prediction:

            print(
                f"Best Candidate: "
                f"{prediction['subcategory']}"
            )

            print(
                f"Similarity: "
                f"{prediction['similarity']:.4f}"
            )

            print(
                f"Margin: "
                f"{prediction['margin']:.4f}"
            )

            print(
                f"Accepted: "
                f"{prediction['accepted']}"
            )

            print("Top Candidates:")

            for candidate in prediction["candidates"][:3]:

                print(
                    f"  {candidate['subcategory']}: "
                    f"{candidate['score']:.4f}"
                )