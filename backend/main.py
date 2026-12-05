from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.model_loader import (
    load_model,
    DEVICE,
    MAX_LENGTH,
    LABEL_MAP,
)

from routers.analysis import router as analysis_router


@asynccontextmanager
async def lifespan(app: FastAPI):

    print("Starting ReviewInsight AI Backend...")

    load_model()

    print("AI Model is ready")

    yield

    print("Shutting down ReviewInsight AI Backend...")


app = FastAPI(
    title="ReviewInsight AI API",
    description=(
        "Aspect-Based Sentiment Analysis API "
        "powered by Target-aware DistilBERT."
    ),
    version="1.0.0",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


app.include_router(analysis_router)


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