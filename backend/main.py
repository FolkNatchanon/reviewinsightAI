import os

from contextlib import asynccontextmanager

from dotenv import load_dotenv

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.model_loader import (
    load_model,
    DEVICE,
    MAX_LENGTH,
    LABEL_MAP,
)

from core.semantic_model import load_semantic_model
from core.semantic_categorizer import build_semantic_index

from routers.analysis import router as analysis_router
from routers.categories import router as categories_router


load_dotenv()


# ========================================
# CORS Configuration
# ========================================

DEFAULT_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]


def get_allowed_origins() -> list[str]:

    configured_origins = os.getenv(
        "ALLOWED_ORIGINS", ""
    )

    extra_origins = [
        origin.strip().rstrip("/")
        for origin in configured_origins.split(",")
        if origin.strip()
    ]

    return list(
        dict.fromkeys(
            DEFAULT_ORIGINS + extra_origins
        )
    )


ALLOWED_ORIGINS = get_allowed_origins()


# ========================================
# Application Lifespan
# ========================================

@asynccontextmanager
async def lifespan(app: FastAPI):

    print("=" * 60)
    print("Starting ReviewInsight AI Backend")
    print("=" * 60)

    print("Allowed CORS Origins:")

    for origin in ALLOWED_ORIGINS:
        print(f" - {origin}")

    print("Loading DistilBERT Sentiment Model...")

    load_model()

    print("Loading MiniLM Semantic Model...")

    load_semantic_model()

    print("Building Semantic Category Index...")

    build_semantic_index()

    print("=" * 60)
    print("All AI Models Ready")
    print("=" * 60)

    yield

    print("ReviewInsight AI Backend shutting down...")


# ========================================
# FastAPI Application
# ========================================

app = FastAPI(
    title="ReviewInsight AI API",
    description=(
        "Aspect-Based Sentiment Analysis API "
        "powered by Target-aware DistilBERT."
    ),
    version="1.0.0",
    lifespan=lifespan,
)


# ========================================
# CORS Middleware
# ========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


# ========================================
# API Routers
# ========================================

app.include_router(analysis_router)
app.include_router(categories_router)


# ========================================
# System Endpoints
# ========================================

@app.get("/", tags=["System"])
def root():

    return {
        "name": "ReviewInsight AI API",
        "version": "1.0.0",
        "status": "running",
    }


@app.get("/health", tags=["System"])
def health():

    return {
        "status": "healthy",
        "model_loaded": True,
        "device": str(DEVICE),
    }


# ========================================
# Model Information
# ========================================

@app.get("/api/model/info", tags=["Model"])
def model_info():

    tokenizer, model = load_model()

    return {
        "name": "ReviewInsight AI",
        "architecture": model.config.model_type,
        "task": "Aspect Term Sentiment Classification",
        "model_variant": "A_Baseline",
        "device": str(DEVICE),
        "max_length": MAX_LENGTH,
        "labels": list(LABEL_MAP.values()),
        "vocabulary_size": len(tokenizer),
        "parameters": sum(
            p.numel() for p in model.parameters()
        ),
    }