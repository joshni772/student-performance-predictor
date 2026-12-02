import unittest

from app.predictor import predict_student_result


class PredictorTests(unittest.TestCase):
    def test_pass_requires_both_thresholds(self):
        prediction = predict_student_result(study_hours=5, attendance=75)
        self.assertEqual(prediction["result"], "PASS")
        self.assertTrue(prediction["is_trained_model"] is False)
        self.assertEqual(prediction["performance_score"], 62.5)

    def test_fails_when_study_hours_are_below_threshold(self):
        prediction = predict_student_result(study_hours=4.5, attendance=90)
        self.assertEqual(prediction["result"], "FAIL")
        self.assertEqual(prediction["study_status"], "Low")
        self.assertTrue(any("5 hours" in text for text in prediction["recommendations"]))

    def test_fails_when_attendance_is_below_threshold(self):
        prediction = predict_student_result(study_hours=8, attendance=74.9)
        self.assertEqual(prediction["result"], "FAIL")
        self.assertEqual(prediction["attendance_status"], "Low")
        self.assertTrue(any("75%" in text for text in prediction["recommendations"]))

    def test_high_values_show_excellent_status(self):
        prediction = predict_student_result(study_hours=8, attendance=90)
        self.assertEqual(prediction["result"], "PASS")
        self.assertEqual(prediction["study_status"], "Excellent")
        self.assertEqual(prediction["attendance_status"], "Excellent")
        self.assertEqual(prediction["performance_score"], 85.0)


if __name__ == "__main__":
    unittest.main()
