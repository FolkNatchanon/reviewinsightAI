import json

from core.hybrid_pipeline import (
    extract_and_categorize,
)


custom_dictionary = {
    "Delivery": {
        "Packaging": [
            "packaging",
            "container"
        ],
        "Delivery Speed": [
            "delivery",
            "courier"
        ]
    },
    "Food": {
        "Menu Items": [
            "ramen",
            "tacos"
        ]
    }
}


def print_result(title, review, dictionary=None):

    print("\n" + "=" * 70)

    print(title)

    print("=" * 70)

    print("Review:", review)

    results = extract_and_categorize(
        review,
        custom_dictionary=dictionary
    )

    print(
        json.dumps(
            results,
            indent=2,
            ensure_ascii=False
        )
    )

    return results


# Test 1: Default pipeline

result = print_result(
    "TEST 1 - Default Pipeline",
    "The pizza was delicious."
)

assert any(
    item["target"].lower() == "pizza"
    and item["category"] == "Food"
    and item["subcategory"] == "Taste"
    for item in result
)


# Test 2: Custom category

result = print_result(
    "TEST 2 - Custom Category",
    "The packaging was terrible.",
    custom_dictionary
)

assert any(
    item["target"].lower() == "packaging"
    and item["category"] == "Delivery"
    and item["subcategory"] == "Packaging"
    for item in result
)


# Test 3: Preserve custom subcategory

result = print_result(
    "TEST 3 - Preserve Custom Subcategory",
    "The ramen was delicious.",
    custom_dictionary
)

assert any(
    item["target"].lower() == "ramen"
    and item["category"] == "Food"
    and item["subcategory"] == "Menu Items"
    and item["categorizationMethod"] == "dictionary"
    for item in result
)


# Test 4: Mixed default and custom aspects

result = print_result(
    "TEST 4 - Mixed Aspects",
    "The packaging was terrible, "
    "but the pizza was delicious.",
    custom_dictionary
)

assert any(
    item["target"].lower() == "packaging"
    and item["category"] == "Delivery"
    for item in result
)

assert any(
    item["target"].lower() == "pizza"
    and item["subcategory"] == "Taste"
    for item in result
)


# Test 5: Implicit aspect

result = print_result(
    "TEST 5 - Implicit Aspect",
    "Way too expensive.",
    custom_dictionary
)

assert any(
    item["aspectType"] == "implicit"
    and item["category"] == "Price"
    for item in result
)


# Test 6: Data isolation

result = print_result(
    "TEST 6 - Data Isolation",
    "The packaging was terrible."
)

assert not any(
    item["target"].lower() == "packaging"
    for item in result
)


# Test 7: Empty dictionary regression

print("\n" + "=" * 70)
print("TEST 7 - Empty Dictionary Regression")
print("=" * 70)

review = (
    "The pizza was delicious, "
    "but the staff were rude."
)

default_result = extract_and_categorize(review)

empty_result = extract_and_categorize(
    review,
    custom_dictionary={}
)

assert default_result == empty_result

print("Default and empty dictionary results match.")


# Test 8: Internal metadata

result = print_result(
    "TEST 8 - Internal Metadata",
    "The packaging was terrible.",
    custom_dictionary
)

assert all(
    "isCustom" not in item
    for item in result
)


print("\n" + "=" * 70)
print("ALL 8 TESTS PASSED")
print("=" * 70)