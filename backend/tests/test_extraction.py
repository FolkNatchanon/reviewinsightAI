import json

from core.aspect_extractor import extract_aspects


reviews = [
    "The food tastes amazing, but the service is slow and the prices are too expensive.",

    "The pizza was delicious, the staff were friendly, and the atmosphere was wonderful.",

    "The customer service was excellent, but the waiting time was too long.",

    "The parking lot was spacious, but the restroom was dirty.",

    "I will definitely come back again.",

    "The food was great, but the food quality was inconsistent.",
]


def main():

    for review in reviews:

        print("=" * 60)
        print(f"Review: {review}")

        results = extract_aspects(review)

        print(f"Detected aspects: {len(results)}")

        print(
            json.dumps(
                results,
                indent=4,
                ensure_ascii=False,
            )
        )


if __name__ == "__main__":
    main()