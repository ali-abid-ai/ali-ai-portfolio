from train import build_models, train_and_evaluate
from sklearn.datasets import load_digits

def test_dataset_and_model_comparison():
    dataset = load_digits()
    result = train_and_evaluate()
    assert dataset.data.shape == (1797, 64)
    assert len(set(dataset.target)) == 10
    assert len(result.comparisons) == 3
    assert {item.name for item in result.comparisons} == set(build_models())
    assert result.selected_model in build_models()

def test_cross_validation_and_heldout_metrics():
    result = train_and_evaluate()
    assert all(0.0 <= item.cv_accuracy_mean <= 1.0 for item in result.comparisons)
    assert all(item.cv_accuracy_std >= 0.0 for item in result.comparisons)
    assert 0.0 <= result.test_accuracy <= 1.0
    assert 0.0 <= result.test_macro_f1 <= 1.0
    assert result.test_samples == 360
    assert len(result.confusion) == 10
    assert all(len(row) == 10 for row in result.confusion)
    assert sum(sum(row) for row in result.confusion) == result.test_samples
    assert "precision" in result.report
