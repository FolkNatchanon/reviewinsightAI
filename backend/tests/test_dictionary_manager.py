from copy import deepcopy

import pytest

from core.aspect_extractor import load_dictionary
from core.dictionary_manager import (
    merge_dictionaries,
    build_custom_keyword_lookup,
)


# ========================================
# Test Fixtures
# ========================================

@pytest.fixture
def default_dictionary():
    return deepcopy(load_dictionary())


@pytest.fixture
def custom_dictionary():
    return {
        "Food": {
            "Menu Items": ["ramen", "udon"],
            "Dietary Options": ["vegan options"],
        },
        "Delivery": {
            "Packaging": ["packaging", "container"],
            "Delivery Speed": [
                "courier",
                "delivery speed",
            ],
        },
    }


# ========================================
# 1. Basic Dictionary Merge (8 Tests)
# ========================================

class TestBasicDictionaryMerge:

    def test_empty_custom_returns_default(
        self,
        default_dictionary,
    ):
        result = merge_dictionaries({})

        assert result == default_dictionary

    def test_adds_custom_category(self):
        result = merge_dictionaries({
            "Delivery": {
                "Packaging": ["packaging"],
            },
        })

        assert "Delivery" in result

        assert result["Delivery"] == {
            "Packaging": ["packaging"],
        }

    def test_adds_custom_subcategory(self):
        result = merge_dictionaries({
            "Food": {
                "Dietary Options": ["vegan options"],
            },
        })

        assert result["Food"]["Dietary Options"] == [
            "vegan options",
        ]

    def test_extends_default_subcategory(
        self,
        default_dictionary,
    ):
        result = merge_dictionaries({
            "Food": {
                "Menu Items": ["ramen"],
            },
        })

        expected = (
            default_dictionary["Food"]["Menu Items"]
            + ["ramen"]
        )

        assert result["Food"]["Menu Items"] == expected

    def test_preserves_all_default_categories(
        self,
        default_dictionary,
        custom_dictionary,
    ):
        result = merge_dictionaries(custom_dictionary)

        for category in default_dictionary:
            assert category in result

    def test_preserves_all_default_keywords(
        self,
        default_dictionary,
        custom_dictionary,
    ):
        result = merge_dictionaries(custom_dictionary)

        for category, subcategories in (
            default_dictionary.items()
        ):
            for subcategory, keywords in (
                subcategories.items()
            ):
                for keyword in keywords:
                    assert keyword in (
                        result[category][subcategory]
                    )

    def test_preserves_empty_custom_category(self):
        result = merge_dictionaries({
            "Delivery": {},
        })

        assert result["Delivery"] == {}

    def test_preserves_empty_custom_subcategory(self):
        result = merge_dictionaries({
            "Delivery": {
                "Tracking": [],
            },
        })

        assert result["Delivery"]["Tracking"] == []


# ========================================
# 2. Normalization & Validation (6 Tests)
# ========================================

class TestNormalizationAndValidation:

    def test_normalizes_custom_category_name(self):
        result = merge_dictionaries({
            "   Delivery    Service   ": {
                "Packaging": ["packaging"],
            },
        })

        assert "Delivery Service" in result

    def test_normalizes_custom_subcategory_name(self):
        result = merge_dictionaries({
            "Delivery": {
                "   Delivery    Speed   ": ["courier"],
            },
        })

        assert "Delivery Speed" in result["Delivery"]

    def test_normalizes_custom_keywords(self):
        result = merge_dictionaries({
            "Delivery": {
                "Delivery Speed": [
                    "   DELIVERY    DRIVER   ",
                ],
            },
        })

        assert result["Delivery"]["Delivery Speed"] == [
            "delivery driver",
        ]

    def test_uses_canonical_default_names(self):
        result = merge_dictionaries({
            "FOOD": {
                "menu items": ["ramen"],
            },
        })

        assert "FOOD" not in result
        assert "menu items" not in result["Food"]

        assert "ramen" in (
            result["Food"]["Menu Items"]
        )

    def test_rejects_duplicate_default_keyword(self):
        with pytest.raises(ValueError):
            merge_dictionaries({
                "Delivery": {
                    "Packaging": ["pizza"],
                },
            })

    def test_rejects_duplicate_custom_keywords(self):
        with pytest.raises(ValueError):
            merge_dictionaries({
                "Delivery": {
                    "Packaging": ["container"],
                    "Tracking": ["CONTAINER"],
                },
            })


# ========================================
# 3. Dictionary Immutability (5 Tests)
# ========================================

class TestDictionaryImmutability:

    def test_does_not_mutate_default_dictionary(
        self,
        default_dictionary,
        custom_dictionary,
    ):
        merge_dictionaries(custom_dictionary)

        assert load_dictionary() == default_dictionary

    def test_does_not_mutate_custom_dictionary(
        self,
        custom_dictionary,
    ):
        original = deepcopy(custom_dictionary)

        merge_dictionaries(custom_dictionary)

        assert custom_dictionary == original

    def test_returns_independent_dictionary_object(self):
        result = merge_dictionaries({})

        assert result is not load_dictionary()

    def test_returns_independent_nested_objects(self):
        result = merge_dictionaries({})

        default = load_dictionary()

        assert result["Food"] is not default["Food"]

        assert (
            result["Food"]["Menu Items"]
            is not default["Food"]["Menu Items"]
        )

    def test_mutating_result_does_not_change_inputs(
        self,
        default_dictionary,
        custom_dictionary,
    ):
        original_custom = deepcopy(custom_dictionary)

        result = merge_dictionaries(custom_dictionary)

        result["Food"]["Menu Items"].append(
            "temporary keyword"
        )

        result["Delivery"]["Packaging"].clear()

        assert load_dictionary() == default_dictionary

        assert custom_dictionary == original_custom


# ========================================
# 4. Custom Keyword Lookup (7 Tests)
# ========================================

class TestCustomKeywordLookup:

    def test_empty_dictionary_returns_empty_lookup(self):
        result = build_custom_keyword_lookup({})

        assert result == {}

    def test_contains_custom_keyword(self):
        result = build_custom_keyword_lookup({
            "Delivery": {
                "Packaging": ["packaging"],
            },
        })

        assert "packaging" in result

    def test_maps_keyword_to_correct_category(self):
        result = build_custom_keyword_lookup({
            "Delivery": {
                "Packaging": ["packaging"],
            },
        })

        assert result["packaging"] == {
            "category": "Delivery",
            "subcategory": "Packaging",
        }

    def test_maps_extended_default_subcategory(self):
        result = build_custom_keyword_lookup({
            "Food": {
                "Menu Items": ["ramen"],
            },
        })

        assert result["ramen"] == {
            "category": "Food",
            "subcategory": "Menu Items",
        }

    def test_normalizes_lookup_keyword(self):
        result = build_custom_keyword_lookup({
            "Delivery": {
                "Delivery Speed": [
                    "   DELIVERY    DRIVER   ",
                ],
            },
        })

        assert "delivery driver" in result

        assert result["delivery driver"] == {
            "category": "Delivery",
            "subcategory": "Delivery Speed",
        }

    def test_excludes_default_keywords(
        self,
        custom_dictionary,
    ):
        result = build_custom_keyword_lookup(
            custom_dictionary
        )

        assert "pizza" not in result
        assert "waiter" not in result
        assert "price" not in result

    def test_contains_all_custom_keywords(
        self,
        custom_dictionary,
    ):
        result = build_custom_keyword_lookup(
            custom_dictionary
        )

        assert len(result) == 7

        assert set(result.keys()) == {
            "ramen",
            "udon",
            "vegan options",
            "packaging",
            "container",
            "courier",
            "delivery speed",
        }


# ========================================
# 5. Request Isolation (4 Tests)
# ========================================

class TestRequestIsolation:

    def test_custom_category_does_not_leak(self):
        first_result = merge_dictionaries({
            "Delivery": {
                "Packaging": ["packaging"],
            },
        })

        second_result = merge_dictionaries({})

        assert "Delivery" in first_result
        assert "Delivery" not in second_result

    def test_custom_keyword_does_not_leak(self):
        first_result = merge_dictionaries({
            "Food": {
                "Menu Items": ["ramen"],
            },
        })

        second_result = merge_dictionaries({})

        assert "ramen" in (
            first_result["Food"]["Menu Items"]
        )

        assert "ramen" not in (
            second_result["Food"]["Menu Items"]
        )

    def test_separate_custom_dictionaries_are_isolated(
        self,
    ):
        first_result = merge_dictionaries({
            "Delivery": {
                "Packaging": ["packaging"],
            },
        })

        second_result = merge_dictionaries({
            "Payment": {
                "Payment Method": ["credit card"],
            },
        })

        assert "Delivery" in first_result
        assert "Payment" not in first_result

        assert "Payment" in second_result
        assert "Delivery" not in second_result

    def test_keyword_lookups_are_isolated(self):
        first_lookup = build_custom_keyword_lookup({
            "Food": {
                "Menu Items": ["ramen"],
            },
        })

        second_lookup = build_custom_keyword_lookup({
            "Delivery": {
                "Packaging": ["packaging"],
            },
        })

        assert "ramen" in first_lookup
        assert "packaging" not in first_lookup

        assert "packaging" in second_lookup
        assert "ramen" not in second_lookup