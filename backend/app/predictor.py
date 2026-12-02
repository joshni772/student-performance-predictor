"""Transparent rule-based predictor matching the final notebook dashboard."""

from typing import Any


def predict_student_result(study_hours: float, attendance: float) -> dict[str, Any]:
    """Return the notebook's pass/fail rule, indicator score, and study guidance.

    This is intentionally a rule-based demo, not a fitted machine-learning model.
    """
    study_hours = float(study_hours)
    attendance = float(attendance)

    passed = study_hours >= 5 and attendance >= 75
    status = "On track" if passed else "Needs support"
    result = "PASS" if passed else "FAIL"

    # This reproduces the simple weighted score used in the notebook's UI.
    performance_score = round((study_hours / 10) * 50 + (attendance / 100) * 50, 1)

    if attendance >= 85:
        attendance_status = "Excellent"
    elif attendance >= 75:
        attendance_status = "Good"
    else:
        attendance_status = "Low"

    if study_hours >= 7:
        study_status = "Excellent"
    elif study_hours >= 5:
        study_status = "Good"
    else:
        study_status = "Low"

    recommendations: list[str] = []
    if study_hours < 5:
        recommendations.append("Build toward at least 5 hours of focused study each day.")
    if attendance < 75:
        recommendations.append("Work toward attending at least 75% of classes.")
    if not recommendations:
        recommendations.append("Keep maintaining this study routine and attendance.")

    if passed:
        summary = "Both study time and attendance meet the notebook's demo thresholds."
    else:
        below = []
        if study_hours < 5:
            below.append("daily study time is below 5 hours")
        if attendance < 75:
            below.append("attendance is below 75%")
        summary = "The demo flags support needs because " + " and ".join(below) + "."

    return {
        "result": result,
        "status": status,
        "summary": summary,
        "performance_score": performance_score,
        "study_status": study_status,
        "attendance_status": attendance_status,
        "recommendations": recommendations,
        "model_type": "rule-based demo",
        "is_trained_model": False,
    }
