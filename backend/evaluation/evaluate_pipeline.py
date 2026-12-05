import csv
import json

from pathlib import Path
from time import perf_counter

from evaluation.metrics import EvaluationMetrics

from evaluation.pipeline_variants import PIPELINES

from core.sentiment import predict_sentiment
from core.model_loader import load_model


BASE_PATH = Path(__file__).resolve().parent

DATASET_PATH = BASE_PATH / "evaluation_dataset.json"

RESULTS_PATH = BASE_PATH / "results"


def load_dataset():

    with open(
        DATASET_PATH,
        "r",
        encoding="utf-8"
    ) as file:

        return json.load(file)


def save_json(path, data):

    with open(
        path,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            data,
            file,
            ensure_ascii=False,
            indent=2
        )


def save_csv(path, rows):

    if not rows:
        return

    with open(
        path,
        "w",
        newline="",
        encoding="utf-8-sig"
    ) as file:

        writer = csv.DictWriter(
            file,
            fieldnames=list(rows[0].keys())
        )

        writer.writeheader()

        writer.writerows(rows)


def evaluate_pipeline(
    pipeline_name,
    pipeline,
    dataset
):

    print("\n" + "=" * 70)

    print(f"Evaluating: {pipeline_name}")

    print("=" * 70)

    metrics = EvaluationMetrics()

    group_metrics = {}

    predictions = []

    errors = []

    prediction_errors = 0

    for index, item in enumerate(
        dataset,
        start=1
    ):

        review = item["review"]

        expected = item["expected_aspects"]

        group = item["group"]

        start_time = perf_counter()

        extracted = pipeline(review)

        predicted = []

        for aspect in extracted:

            try:

                sentiment_result = predict_sentiment(
                    review=review,
                    start=aspect["start"],
                    end=aspect["end"]
                )

                predicted.append({
                    **aspect,

                    "sentiment":
                        sentiment_result["sentiment"],

                    "confidence":
                        sentiment_result["confidence"],

                    "probabilities":
                        sentiment_result["probabilities"]
                })

            except Exception as error:

                prediction_errors += 1

                predicted.append({
                    **aspect,
                    "sentiment": None,
                    "prediction_error": str(error)
                })

        processing_time_ms = (
            perf_counter() - start_time
        ) * 1000

        match_result = metrics.update(
            expected,
            predicted,
            processing_time_ms
        )

        if group not in group_metrics:

            group_metrics[group] = EvaluationMetrics()

        group_metrics[group].update(
            expected,
            predicted,
            processing_time_ms
        )

        predictions.append({
            "id": item["id"],
            "group": group,
            "review": review,
            "expected": expected,
            "predicted": predicted,
            "processing_time_ms": processing_time_ms
        })

        for gold, prediction in match_result["matched"]:

            error_types = []

            if gold["category"] != prediction["category"]:

                error_types.append("category")

            if gold["subcategory"] != prediction["subcategory"]:

                error_types.append("subcategory")

            if gold["sentiment"] != prediction.get("sentiment"):

                error_types.append("sentiment")

            if error_types:

                errors.append({
                    "id": item["id"],
                    "group": group,
                    "review": review,
                    "error_type": error_types,
                    "expected": gold,
                    "predicted": prediction
                })

        for false_positive in match_result["false_positives"]:

            errors.append({
                "id": item["id"],
                "group": group,
                "review": review,
                "error_type": ["false_positive"],
                "predicted": false_positive
            })

        for false_negative in match_result["false_negatives"]:

            errors.append({
                "id": item["id"],
                "group": group,
                "review": review,
                "error_type": ["false_negative"],
                "expected": false_negative
            })

        if index % 10 == 0 or index == len(dataset):

            print(
                f"Processed: {index}/{len(dataset)}",
                flush=True
            )

    summary = {
        "pipeline": pipeline_name,
        **metrics.summary(),
        "prediction_errors": prediction_errors
    }

    group_results = [
        {
            "pipeline": pipeline_name,
            "group": group,
            **group_metric.summary()
        }
        for group, group_metric in group_metrics.items()
    ]

    save_json(
        RESULTS_PATH / f"{pipeline_name}_predictions.json",
        predictions
    )

    save_json(
        RESULTS_PATH / f"{pipeline_name}_errors.json",
        errors
    )

    save_json(
        RESULTS_PATH / f"{pipeline_name}_summary.json",
        summary
    )

    return summary, group_results


def print_comparison(results):

    print("\n" + "=" * 85)

    print("PIPELINE COMPARISON")

    print("=" * 85)

    header = (
        f"{'Metric':<34}"
        f"{'P1':>15}"
        f"{'P2':>15}"
        f"{'P3':>15}"
    )

    print(header)

    print("-" * 85)

    percentage_metrics = [
        "extraction_precision",
        "extraction_recall",
        "extraction_f1",
        "category_accuracy",
        "subcategory_accuracy",
        "sentiment_accuracy",
        "end_to_end_precision",
        "end_to_end_recall",
        "end_to_end_f1",
        "review_coverage",
        "exact_review_accuracy",
        "no_aspect_accuracy",
        "explicit_extraction_f1",
        "implicit_extraction_f1",
        "explicit_sentiment_accuracy",
        "implicit_sentiment_accuracy"
    ]

    for metric in percentage_metrics:

        row = f"{metric:<34}"

        for result in results:

            value = result[metric]

            if value is None:

                row += f"{'N/A':>15}"

            else:

                row += f"{value:>14.2%} "

        print(row)

    print("-" * 85)

    count_metrics = [
        "expected_aspects",
        "predicted_aspects",
        "extraction_tp",
        "extraction_fp",
        "extraction_fn",
        "prediction_errors"
    ]

    for metric in count_metrics:

        row = f"{metric:<34}"

        for result in results:

            row += f"{result[metric]:>15}"

        print(row)

    print("-" * 85)

    row = f"{'Average Processing Time (ms)':<34}"

    for result in results:

        row += (
            f"{result['average_processing_time_ms']:>15.2f}"
        )

    print(row)

    print("=" * 85)


def main():

    RESULTS_PATH.mkdir(
        parents=True,
        exist_ok=True
    )

    dataset = load_dataset()

    print(f"Loaded {len(dataset)} evaluation reviews.")

    print("Loading sentiment model...")

    load_model()

    # Warm up all pipelines before timing.
    # These examples are not part of the evaluation.

    warmup_reviews = [
        "The food was good.",
        "The atmosphere was overwhelming.",
        "We waited for 30 minutes."
    ]

    print("Warming up pipelines...")

    for pipeline in PIPELINES.values():

        for review in warmup_reviews:

            for aspect in pipeline(review):

                predict_sentiment(
                    review=review,
                    start=aspect["start"],
                    end=aspect["end"]
                )

    all_results = []

    all_group_results = []

    for pipeline_name, pipeline in PIPELINES.items():

        summary, group_results = evaluate_pipeline(
            pipeline_name,
            pipeline,
            dataset
        )

        all_results.append(summary)

        all_group_results.extend(group_results)

    save_csv(
        RESULTS_PATH / "pipeline_comparison.csv",
        all_results
    )

    save_csv(
        RESULTS_PATH / "group_comparison.csv",
        all_group_results
    )

    save_json(
        RESULTS_PATH / "pipeline_comparison.json",
        all_results
    )

    print_comparison(all_results)

    print("\nEvaluation completed successfully.")

    print(f"Results saved to: {RESULTS_PATH}")


if __name__ == "__main__":

    main()