from train import build_models, train_and_evaluate
from sklearn.datasets import load_wine


def test_dataset_and_model_comparison_are_complete():
    dataset = load_wine()
    result = train_and_evaluate()
    assert dataset.data.shape == (178, 13)
    assert len(dataset.target_names) == 3
    assert len(result.comparisons) == 3
    assert {item.name for item in result.comparisons} == set(build_models())
    assert result.selected_model in build_models()


def test_cross_validation_and_holdout_metrics_are_valid():
    result = train_and_evaluate()
    assert all(0.0 <= item.cv_accuracy_mean <= 1.0 for item in result.comparisons)
    assert all(item.cv_accuracy_std >= 0.0 for item in result.comparisons)
    assert 0.0 <= result.test_accuracy <= 1.0
    assert 0.0 <= result.test_macro_f1 <= 1.0
    assert result.test_samples == 36
    assert len(result.confusion) == 3
    assert all(len(row) == 3 for row in result.confusion)
    assert sum(sum(row) for row in result.confusion) == result.test_samples
    assert "precision" in result.report
    assert len(result.feature_importance) == 13
    assert all(name and isinstance(score, float) for name, score in result.feature_importance)
    assert result.feature_importance[0][1] >= result.feature_importance[-1][1]
