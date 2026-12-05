import json

from core.sentiment import predict_sentiment


def main():
    review = (
        "The food tastes amazing, but the service "
        "is slow and the prices are too expensive."
    )

    targets = [
        "food",
        "service",
        "prices",
    ]

    print("=" * 60)
    print("ReviewInsight AI - Model Inference Test")
    print("=" * 60)

    print(f"\nReview: {review}\n")

    for target in targets:
        start = review.index(target)
        end = start + len(target)

        result = predict_sentiment(
            review=review,
            start=start,
            end=end,
        )

        print(
            json.dumps(
                result,
                indent=4,
                ensure_ascii=False,
            )
        )

        print("-" * 60)


if __name__ == "__main__":
    main()