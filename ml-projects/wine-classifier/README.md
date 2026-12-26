# Wine Dataset Classifier — model comparison

A reproducible educational classification experiment using scikit-learn's built-in Wine dataset.

## Question
Can three common classifiers distinguish the dataset's three wine cultivars from 13 numeric measurements?

## Dataset
- 178 labelled samples, 13 numeric features, three classes.
- Loaded from `sklearn.datasets.load_wine`; no external download is required.
- This is a small, curated teaching dataset, not a representative production dataset.

## Method
1. Create a stratified 80/20 train/test split with a fixed random seed.
2. Compare Logistic Regression, Random Forest, and Support Vector Classification with stratified five-fold cross-validation on the training split.
3. Keep preprocessing inside each model pipeline to avoid fitting the scaler on validation folds.
4. Select the model with the highest mean cross-validation accuracy.
5. Refit that model on the full training split and evaluate once on the untouched test split.
6. Report test accuracy, macro F1, confusion matrix, and per-class precision/recall/F1.
7. Run 20-repeat permutation feature importance on the untouched test set and rank the 13 measurements by their mean accuracy decrease. This is an interpretation aid, not causal evidence.

## Reproducibility
```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
python train.py
python -m pytest -q
```

The program prints the selected model and measured metrics when run, plus a ranked permutation-importance table for the held-out set. No score or feature ranking is hard-coded into the project description.

## Limitations
This is an educational benchmark using a small, curated dataset. Cross-validation and held-out metrics are dataset-specific, and do not establish real-world or production performance.
