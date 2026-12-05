def safe_divide(numerator, denominator):

    if denominator == 0:
        return 0.0

    return numerator / denominator


def calculate_prf(tp, fp, fn):

    precision = safe_divide(
        tp,
        tp + fp
    )

    recall = safe_divide(
        tp,
        tp + fn
    )

    f1 = safe_divide(
        2 * precision * recall,
        precision + recall
    )

    return {
        "precision": precision,
        "recall": recall,
        "f1": f1
    }


def aspect_key(aspect):

    return (
        aspect["start"],
        aspect["end"],
        aspect["aspectType"]
    )


def match_aspects(expected, predicted):

    matched = []

    unmatched_expected = []

    used_predictions = set()

    for gold in expected:

        found_index = None

        for index, prediction in enumerate(predicted):

            if index in used_predictions:
                continue

            if aspect_key(gold) == aspect_key(prediction):

                found_index = index
                break

        if found_index is None:

            unmatched_expected.append(gold)

        else:

            used_predictions.add(found_index)

            matched.append((
                gold,
                predicted[found_index]
            ))

    unmatched_predicted = [
        prediction
        for index, prediction in enumerate(predicted)
        if index not in used_predictions
    ]

    return (
        matched,
        unmatched_expected,
        unmatched_predicted
    )


class EvaluationMetrics:

    def __init__(self):

        self.total_reviews = 0

        self.expected_aspects = 0
        self.predicted_aspects = 0

        self.extraction_tp = 0
        self.extraction_fp = 0
        self.extraction_fn = 0

        self.category_correct = 0
        self.subcategory_correct = 0
        self.sentiment_correct = 0

        self.end_to_end_correct = 0

        self.matched_reviews = 0

        self.no_aspect_reviews = 0
        self.no_aspect_correct = 0

        self.exact_review_matches = 0

        self.processing_times = []

        self.type_stats = {
            "explicit": {
                "expected": 0,
                "predicted": 0,
                "matched": 0,
                "sentiment_correct": 0,
                "end_to_end_correct": 0
            },
            "implicit": {
                "expected": 0,
                "predicted": 0,
                "matched": 0,
                "sentiment_correct": 0,
                "end_to_end_correct": 0
            }
        }


    def update(
        self,
        expected,
        predicted,
        processing_time_ms
    ):

        self.total_reviews += 1

        self.expected_aspects += len(expected)
        self.predicted_aspects += len(predicted)

        self.processing_times.append(
            processing_time_ms
        )

        if predicted:
            self.matched_reviews += 1

        if not expected:

            self.no_aspect_reviews += 1

            if not predicted:
                self.no_aspect_correct += 1

        for aspect in expected:

            aspect_type = aspect["aspectType"]

            self.type_stats[aspect_type]["expected"] += 1

        for aspect in predicted:

            aspect_type = aspect["aspectType"]

            self.type_stats[aspect_type]["predicted"] += 1

        (
            matched,
            unmatched_expected,
            unmatched_predicted
        ) = match_aspects(
            expected,
            predicted
        )

        self.extraction_tp += len(matched)

        self.extraction_fp += len(
            unmatched_predicted
        )

        self.extraction_fn += len(
            unmatched_expected
        )

        review_end_to_end_correct = 0

        for gold, prediction in matched:

            aspect_type = gold["aspectType"]

            type_result = self.type_stats[aspect_type]

            type_result["matched"] += 1

            category_correct = (
                gold["category"]
                == prediction["category"]
            )

            subcategory_correct = (
                category_correct
                and gold["subcategory"]
                == prediction["subcategory"]
            )

            sentiment_correct = (
                gold["sentiment"]
                == prediction.get("sentiment")
            )

            if category_correct:

                self.category_correct += 1

            if subcategory_correct:

                self.subcategory_correct += 1

            if sentiment_correct:

                self.sentiment_correct += 1

                type_result["sentiment_correct"] += 1

            if (
                category_correct
                and subcategory_correct
                and sentiment_correct
            ):

                self.end_to_end_correct += 1

                type_result["end_to_end_correct"] += 1

                review_end_to_end_correct += 1

        if (
            not unmatched_expected
            and not unmatched_predicted
            and review_end_to_end_correct == len(expected)
        ):

            self.exact_review_matches += 1

        return {
            "matched": matched,
            "false_positives": unmatched_predicted,
            "false_negatives": unmatched_expected
        }


    def summary(self):

        extraction = calculate_prf(
            self.extraction_tp,
            self.extraction_fp,
            self.extraction_fn
        )

        end_to_end = calculate_prf(
            self.end_to_end_correct,
            self.predicted_aspects
            - self.end_to_end_correct,
            self.expected_aspects
            - self.end_to_end_correct
        )

        result = {

            "total_reviews": self.total_reviews,

            "expected_aspects": self.expected_aspects,

            "predicted_aspects": self.predicted_aspects,

            "extraction_tp": self.extraction_tp,

            "extraction_fp": self.extraction_fp,

            "extraction_fn": self.extraction_fn,

            "extraction_precision":
                extraction["precision"],

            "extraction_recall":
                extraction["recall"],

            "extraction_f1":
                extraction["f1"],

            "category_accuracy": safe_divide(
                self.category_correct,
                self.extraction_tp
            ),

            "subcategory_accuracy": safe_divide(
                self.subcategory_correct,
                self.extraction_tp
            ),

            "sentiment_accuracy": safe_divide(
                self.sentiment_correct,
                self.extraction_tp
            ),

            "end_to_end_precision":
                end_to_end["precision"],

            "end_to_end_recall":
                end_to_end["recall"],

            "end_to_end_f1":
                end_to_end["f1"],

            "review_coverage": safe_divide(
                self.matched_reviews,
                self.total_reviews
            ),

            "exact_review_accuracy": safe_divide(
                self.exact_review_matches,
                self.total_reviews
            ),

            "no_aspect_accuracy": safe_divide(
                self.no_aspect_correct,
                self.no_aspect_reviews
            ),

            "average_processing_time_ms": safe_divide(
                sum(self.processing_times),
                len(self.processing_times)
            ),

            "total_processing_time_ms":
                sum(self.processing_times)
        }

        for aspect_type, stats in self.type_stats.items():

            extraction_type = calculate_prf(
                stats["matched"],
                stats["predicted"] - stats["matched"],
                stats["expected"] - stats["matched"]
            )

            result[f"{aspect_type}_expected"] = (
                stats["expected"]
            )

            result[f"{aspect_type}_predicted"] = (
                stats["predicted"]
            )

            result[f"{aspect_type}_extraction_f1"] = (
                extraction_type["f1"]
            )

            result[f"{aspect_type}_sentiment_accuracy"] = (
                safe_divide(
                    stats["sentiment_correct"],
                    stats["matched"]
                )
                if stats["matched"] > 0
                else None
            )

        return result