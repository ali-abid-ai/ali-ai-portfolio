"""Train and evaluate a reproducible Iris classifier."""
from __future__ import annotations
from dataclasses import dataclass
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

@dataclass
class Evaluation:
    model: Pipeline
    accuracy: float
    confusion: list[list[int]]
    report: str
    test_size: int

def train_and_evaluate() -> Evaluation:
    dataset = load_iris()
    X_train, X_test, y_train, y_test = train_test_split(
        dataset.data, dataset.target, test_size=0.25,
        random_state=42, stratify=dataset.target,
    )
    model = Pipeline([
        ("scale", StandardScaler()),
        ("classifier", LogisticRegression(max_iter=1000, random_state=42)),
    ])
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    return Evaluation(
        model=model,
        accuracy=float(accuracy_score(y_test, predictions)),
        confusion=confusion_matrix(y_test, predictions).tolist(),
        report=classification_report(y_test, predictions, target_names=dataset.target_names, zero_division=0),
        test_size=len(y_test),
    )

if __name__ == "__main__":
    result = train_and_evaluate()
    print("Iris classification · held-out test set")
    print(f"Accuracy: {result.accuracy:.1%} ({result.test_size} test samples)")
    print("Confusion matrix (rows=true, columns=predicted):")
    for row in result.confusion:
        print(row)
    print("\nClassification report:")
    print(result.report)
