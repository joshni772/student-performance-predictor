"""FastAPI service for the Student Performance Predictor."""
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.predictor import predict_student_result

app = FastAPI(
    title="Student Performance Predictor API",
    description=(
        "A local, rule-based demonstration based on the final two-input predictor "
        "in the reference notebook. It is not a trained ML model."
    ),
    version="1.0.0",
)


frontend_origin = os.getenv("FRONTEND_ORIGIN")

allowed_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

if frontend_origin:
    allowed_origins.append(frontend_origin.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)



class PredictionRequest(BaseModel):
    study_hours: float = Field(ge=0, le=10, description="Focused study hours per day")
    attendance: float = Field(ge=0, le=100, description="Attendance percentage")


class PredictionResponse(BaseModel):
    result: str
    status: str
    summary: str
    performance_score: float
    study_status: str
    attendance_status: str
    recommendations: list[str]
    model_type: str
    is_trained_model: bool


@app.get("/", tags=["status"])
def root() -> dict[str, str]:
    return {"name": "Student Performance Predictor API", "docs": "/docs"}


@app.get("/api/health", tags=["status"])
def health() -> dict[str, str]:
    return {"status": "ok", "mode": "rule-based demo"}


@app.post("/api/predict", response_model=PredictionResponse, tags=["prediction"])
def predict(request: PredictionRequest) -> dict:
    return predict_student_result(request.study_hours, request.attendance)
