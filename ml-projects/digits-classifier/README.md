# Handwritten Digits Classifier — reproducible model comparison

A multi-class image-feature classification study using scikit-learn's built-in handwritten-digits dataset. Each example is an 8×8 grayscale image represented by 64 numeric pixel-intensity features. The task is to classify the digit from 0 to 9.

## Dataset and split
- 1,797 labelled samples, 64 features, 10 classes.
- Stratified 80/20 train/test split with a fixed seed (42): 1,437 training and 360 held-out test samples.
- No external download is required; the dataset is loaded from scikit-learn.

## Experimental method
1. Compare Logistic Regression, Random Forest and RBF Support Vector Classification.
2. Use stratified five-fold cross-validation on the training partition for model selection.
3. Keep feature scaling inside the Logistic Regression and SVC pipelines to avoid preprocessing leakage between folds.
4. Select the model by mean cross-validation accuracy, refit it on the full training partition and evaluate once on the untouched test partition.
5. Report accuracy, macro F1, a 10×10 confusion matrix and per-class precision/recall/F1.

## Reproduced result
With the documented split and settings, RBF Support Vector Classification is selected by cross-validation and achieves **98.1% held-out accuracy** and **0.9805 macro F1** on 360 test samples. The confusion matrix and per-class report are printed by the training script rather than copied into source as assumed results.

## Run locally
```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
python train.py
python -m pytest -q
```

## Limitations
This is a curated educational benchmark of small, centred digit images. It does not establish performance on real-world handwriting, scanned documents, diverse devices or deployment conditions. The reported score is specific to one fixed split and should not be treated as a production guarantee.

## What this experiment demonstrates
Dataset inspection, stratified splitting, cross-validation, model comparison, leakage-aware preprocessing, multi-class evaluation, confusion-matrix interpretation and reproducible testing.
