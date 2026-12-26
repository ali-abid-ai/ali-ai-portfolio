"""Compare three classifiers on sklearn's Wine dataset without preprocessing leakage."""
from __future__ import annotations

from dataclasses import dataclass

from sklearn.datasets import load_wine
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, f1_score
from sklearn.inspection import permutation_importance
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC


@dataclass
class ModelResult:
    name: str
    cv_accuracy_mean: float
    cv_accuracy_std: float


@dataclass
class Evaluation:
    selected_model: str
    comparisons: list[ModelResult]
    test_accuracy: float
    test_macro_f1: float
    test_samples: int
    confusion: list[list[int]]
    report: str
    feature_importance: list[tuple[str, float]]


def build_models() -> dict[str, Pipeline]:
    return {
        "Logistic Regression": Pipeline([
            ("scale", StandardScaler()),
            ("model", LogisticRegression(max_iter=3000, random_state=42)),
        ]),
        "Random Forest": Pipeline([
            ("scale", StandardScaler()),
            ("model", RandomForestClassifier(n_estimators=250, random_state=42)),
        ]),
        "Support Vector Classifier": Pipeline([
            ("scale", StandardScaler()),
            ("model", SVC(kernel="rbf")),
        ]),
    }


def train_and_evaluate() -> Evaluation:
    dataset = load_wine()
    x_train, x_test, y_train, y_test = train_test_split(
        dataset.data, dataset.target, test_size=0.20,
        random_state=42, stratify=dataset.target,
    )
    folds = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    models = build_models()
    comparisons: list[ModelResult] = []
    for name, pipeline in models.items():
        scores = cross_val_score(pipeline, x_train, y_train, cv=folds, scoring="accuracy")
        comparisons.append(ModelResult(name, float(scores.mean()), float(scores.std())))

    selected = max(comparisons, key=lambda result: result.cv_accuracy_mean)
    final_model = models[selected.name]
    final_model.fit(x_train, y_train)
    predictions = final_model.predict(x_test)
    importance = permutation_importance(final_model, x_test, y_test, n_repeats=20, random_state=42, scoring="accuracy")
    ranked_importance = sorted(zip(dataset.feature_names, importance.importances_mean), key=lambda item: item[1], reverse=True)
    return Evaluation(
        selected_model=selected.name,
        comparisons=comparisons,
        test_accuracy=float(accuracy_score(y_test, predictions)),
        test_macro_f1=float(f1_score(y_test, predictions, average="macro")),
        test_samples=len(y_test),
        confusion=confusion_matrix(y_test, predictions).tolist(),
        report=classification_report(y_test, predictions, target_names=dataset.target_names, zero_division=0),
        feature_importance=[(name, float(score)) for name, score in ranked_importance],
    )


if __name__ == "__main__":
    result = train_and_evaluate()
    print("Wine dataset · model comparison")
    print("Cross-validation results:")
    for item in result.comparisons:
        print(f"- {item.name}: {item.cv_accuracy_mean:.3f} ± {item.cv_accuracy_std:.3f}")
    print(f"Selected model: {result.selected_model}")
    print(f"Held-out accuracy: {result.test_accuracy:.3f}")
    print(f"Held-out macro F1: {result.test_macro_f1:.3f}")
    print(f"Test samples: {result.test_samples}")
    print("Confusion matrix (rows=true, columns=predicted):")
    for row in result.confusion:
        print(row)
    print("Classification report:")
    print(result.report)
    print("Held-out permutation feature importance (mean accuracy decrease; 20 repeats):")
    for feature, score in result.feature_importance[:5]:
        print(f"- {feature}: {score:.3f}")
