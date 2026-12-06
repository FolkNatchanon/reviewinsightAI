from copy import deepcopy

import pytest

from core.dictionary_validator import validate_custom_dictionary
from core.aspect_extractor import load_dictionary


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
            "Menu Items": ["ramen"],
            "Dietary Options": ["vegan options"],
        },
        "Delivery": {
            "Packaging": ["packaging", "container"],
            "Delivery Speed": ["courier"],
        },
    }


# ========================================
# 1. Valid Dictionary (6 Tests)
# ========================================

class TestValidDictionary:

    def test_accepts_empty_dictionary(self):
        result = validate_custom_dictionary({})

        assert result == {}

    def test_accepts_custom_category(self):
        dictionary = {
            "Delivery": {
                "Packaging": ["packaging"],
            },
        }

        result = validate_custom_dictionary(dictionary)

        assert result == dictionary

    def test_accepts_default_category_extension(self):
        dictionary = {
            "Food": {
                "Dietary Options": ["vegan options"],
            },
        }

        result = validate_custom_dictionary(dictionary)

        assert result == dictionary

    def test_accepts_default_subcategory_extension(self):
        dictionary = {
            "Food": {
                "Menu Items": ["ramen"],
            },
        }

        result = validate_custom_dictionary(dictionary)

        assert result == dictionary

    def test_accepts_empty_custom_category(self):
        dictionary = {
            "Delivery": {},
        }

        result = validate_custom_dictionary(dictionary)

        assert result == dictionary

    def test_accepts_empty_custom_subcategory(self):
        dictionary = {
            "Delivery": {
                "Packaging": [],
            },
        }

        result = validate_custom_dictionary(dictionary)

        assert result == dictionary


# ========================================
# 2. Normalization (5 Tests)
# ========================================

class TestNormalization:

    def test_normalizes_category_whitespace(self):
        result = validate_custom_dictionary({
            "   Delivery    Service   ": {
                "Packaging": ["packaging"],
            },
        })

        assert "Delivery Service" in result

    def test_normalizes_subcategory_whitespace(self):
        result = validate_custom_dictionary({
            "Delivery": {
                "   Delivery    Speed   ": ["courier"],
            },
        })

        assert "Delivery Speed" in result["Delivery"]

    def test_normalizes_keyword_lowercase(self):
        result = validate_custom_dictionary({
            "Food": {
                "Menu Items": ["RAMEN"],
            },
        })

        assert result["Food"]["Menu Items"] == ["ramen"]

    def test_normalizes_keyword_whitespace(self):
        result = validate_custom_dictionary({
            "Delivery": {
                "Delivery Speed": [
                    "   Delivery    Driver   ",
                ],
            },
        })

        assert result["Delivery"]["Delivery Speed"] == [
            "delivery driver",
        ]

    def test_canonicalizes_default_names(self):
        result = validate_custom_dictionary({
            "  FOOD  ": {
                "menu items": ["ramen"],
            },
        })

        assert result == {
            "Food": {
                "Menu Items": ["ramen"],
            },
        }


# ========================================
# 3. Category Validation (6 Tests)
# ========================================

class TestCategoryValidation:

    def test_rejects_empty_category_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "": {},
            })

    def test_rejects_whitespace_category_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "    ": {},
            })

    def test_rejects_symbol_only_category_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "!!!": {},
            })

    def test_rejects_category_name_over_limit(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "A" * 51: {},
            })

    def test_rejects_reserved_category_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "__proto__": {},
            })

    def test_accepts_maximum_category_name_length(self):
        name = "A" * 50

        result = validate_custom_dictionary({
            name: {},
        })

        assert name in result


# ========================================
# 4. Subcategory Validation (5 Tests)
# ========================================

class TestSubcategoryValidation:

    def test_rejects_empty_subcategory_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "": [],
                },
            })

    def test_rejects_whitespace_subcategory_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "    ": [],
                },
            })

    def test_rejects_symbol_only_subcategory_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "@#$": [],
                },
            })

    def test_rejects_subcategory_name_over_limit(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "A" * 51: [],
                },
            })

    def test_rejects_reserved_subcategory_name(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "constructor": [],
                },
            })


# ========================================
# 5. Keyword Validation (6 Tests)
# ========================================

class TestKeywordValidation:

    def test_rejects_empty_keyword(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": [""],
                },
            })

    def test_rejects_whitespace_keyword(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": ["    "],
                },
            })

    def test_rejects_symbol_only_keyword(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": ["!!!"],
                },
            })

    def test_rejects_keyword_over_limit(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": ["a" * 81],
                },
            })

    def test_accepts_maximum_keyword_length(self):
        keyword = "a" * 80

        result = validate_custom_dictionary({
            "Delivery": {
                "Packaging": [keyword],
            },
        })

        assert result["Delivery"]["Packaging"] == [
            keyword,
        ]

    def test_accepts_multi_word_keyword(self):
        result = validate_custom_dictionary({
            "Delivery": {
                "Delivery Speed": ["delivery driver"],
            },
        })

        assert result["Delivery"]["Delivery Speed"] == [
            "delivery driver",
        ]


# ========================================
# 6. Duplicate Protection (7 Tests)
# ========================================

class TestDuplicateProtection:

    def test_rejects_duplicate_categories(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {},
                "DELIVERY": {},
            })

    def test_rejects_duplicate_subcategories(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": [],
                    "PACKAGING": [],
                },
            })

    def test_rejects_duplicate_keywords(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": [
                        "packaging",
                        "packaging",
                    ],
                },
            })

    def test_rejects_case_insensitive_keyword_duplicates(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": [
                        "packaging",
                        "PACKAGING",
                    ],
                },
            })

    def test_rejects_duplicates_across_subcategories(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": ["container"],
                    "Tracking": ["container"],
                },
            })

    def test_rejects_duplicates_across_categories(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": ["container"],
                },
                "Food": {
                    "Menu Items": ["container"],
                },
            })

    def test_rejects_existing_default_keyword(self):
        with pytest.raises(ValueError):
            validate_custom_dictionary({
                "Delivery": {
                    "Packaging": ["pizza"],
                },
            })


# ========================================
# 7. Limits & Immutability (5 Tests)
# ========================================

class TestLimitsAndImmutability:

    def test_rejects_more_than_20_categories(self):
        dictionary = {
            f"Custom Category {index}": {}
            for index in range(21)
        }

        with pytest.raises(ValueError):
            validate_custom_dictionary(dictionary)

    def test_rejects_more_than_20_subcategories(self):
        dictionary = {
            "Delivery": {
                f"Custom Subcategory {index}": []
                for index in range(21)
            },
        }

        with pytest.raises(ValueError):
            validate_custom_dictionary(dictionary)

    def test_rejects_more_than_500_keywords(self):
        dictionary = {
            "Delivery": {
                "Packaging": [
                    f"custom keyword {index}"
                    for index in range(501)
                ],
            },
        }

        with pytest.raises(ValueError):
            validate_custom_dictionary(dictionary)

    def test_does_not_mutate_custom_dictionary(
        self,
        custom_dictionary,
    ):
        original = deepcopy(custom_dictionary)

        validate_custom_dictionary(custom_dictionary)

        assert custom_dictionary == original

    def test_does_not_mutate_default_dictionary(
        self,
        default_dictionary,
        custom_dictionary,
    ):
        validate_custom_dictionary(custom_dictionary)

        assert load_dictionary() == default_dictionary