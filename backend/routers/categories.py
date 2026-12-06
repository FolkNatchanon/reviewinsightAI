from fastapi import APIRouter, HTTPException

from core.aspect_extractor import load_dictionary

from core.dictionary_validator import (
    validate_custom_dictionary,
)

from core.dictionary_manager import (
    merge_dictionaries,
)

from schemas.categories import (
    CustomDictionaryRequest,
    CustomDictionaryResponse,
    DictionarySummary,
)


router = APIRouter(
    prefix="/api/categories",
    tags=["Categories"],
)


def calculate_dictionary_summary(
    dictionary: dict[str, dict[str, list[str]]]
) -> DictionarySummary:

    total_categories = len(dictionary)

    total_subcategories = sum(
        len(subcategories)
        for subcategories in dictionary.values()
    )

    total_keywords = sum(
        len(keywords)
        for subcategories in dictionary.values()
        for keywords in subcategories.values()
    )

    return DictionarySummary(
        totalCategories=total_categories,
        totalSubcategories=total_subcategories,
        totalKeywords=total_keywords,
    )


# ========================================
# Get Default Dictionary
# ========================================

@router.get("/default")
def get_default_categories():

    dictionary = load_dictionary()

    return {
        "categories": dictionary,
        "summary": calculate_dictionary_summary(
            dictionary
        ),
    }


# ========================================
# Validate Custom Dictionary
# ========================================

@router.post(
    "/validate",
    response_model=CustomDictionaryResponse,
)
def validate_categories(
    request: CustomDictionaryRequest
):

    try:

        validated_dictionary = validate_custom_dictionary(
            request.categories
        )

    except ValueError as error:

        raise HTTPException(
            status_code=422,
            detail=str(error),
        ) from error

    return CustomDictionaryResponse(
        valid=True,
        categories=validated_dictionary,
        summary=calculate_dictionary_summary(
            validated_dictionary
        ),
    )


# ========================================
# Preview Merged Dictionary
# ========================================

@router.post("/preview")
def preview_categories(
    request: CustomDictionaryRequest
):

    try:

        merged_dictionary = merge_dictionaries(
            request.categories
        )

    except ValueError as error:

        raise HTTPException(
            status_code=422,
            detail=str(error),
        ) from error

    return {
        "categories": merged_dictionary,
        "summary": calculate_dictionary_summary(
            merged_dictionary
        ),
    }