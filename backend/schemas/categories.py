from pydantic import BaseModel, Field


MAX_CATEGORIES = 20

MAX_SUBCATEGORIES = 20

MAX_TOTAL_KEYWORDS = 500

MAX_NAME_LENGTH = 50

MAX_KEYWORD_LENGTH = 80


class CustomDictionaryRequest(BaseModel):

    categories: dict[str, dict[str, list[str]]] = Field(
        default_factory=dict,
        max_length=MAX_CATEGORIES,
    )


class DictionarySummary(BaseModel):

    totalCategories: int

    totalSubcategories: int

    totalKeywords: int


class CustomDictionaryResponse(BaseModel):

    valid: bool

    categories: dict[str, dict[str, list[str]]]

    summary: DictionarySummary