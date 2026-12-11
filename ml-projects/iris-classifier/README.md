# Iris Classifier — first supervised ML experiment

A reproducible classification project using Python and scikit-learn. It trains a real model on scikit-learn's built-in Iris dataset, evaluates it on held-out data, and reports a confusion matrix and per-class precision/recall/F1.

## Problem
Predict one of three Iris species from four flower measurements. This is a compact educational exercise, not a production model or a claim of broad ML expertise.

## Method
- Dataset: built-in Iris dataset (150 labelled samples, four numeric features, three classes).
- Split: stratified 75% training / 25% held-out testing, fixed random seed 42.
- Pipeline: StandardScaler followed by LogisticRegression.
- Evaluation: accuracy, classification report, and confusion matrix.
- Reproducibility: deterministic split and model seed; automated test checks the evaluation path.

## Reproduced baseline result
With these settings, the held-out set contains 38 samples and the baseline run achieves **92.1% accuracy**. Confusion matrix (rows = actual class, columns = predicted class):

| Actual / Predicted | Setosa | Versicolor | Virginica |
|---|---:|---:|---:|
| Setosa | 12 | 0 | 0 |
| Versicolor | 0 | 12 | 1 |
| Virginica | 0 | 2 | 11 |

This is one fixed split, not cross-validation. The score is dataset-specific and should not be interpreted as real-world performance.

## Run locally
    python -m venv .venv
    # Windows: .venv\Scripts\activate
    # macOS/Linux: source .venv/bin/activate
    python -m pip install -r requirements.txt
    python train.py
    python -m pytest -q

## What I learned
Data splitting, feature scaling, model pipelines, supervised classification, reproducible experiments, and evaluating predictions with a confusion matrix.

## Next improvements
Compare a decision tree and k-nearest neighbours baseline, add stratified cross-validation, inspect per-class errors, and document limitations before trying a less curated dataset.
