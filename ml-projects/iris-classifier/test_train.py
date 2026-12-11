from train import train_and_evaluate

def test_training_is_reproducible_and_evaluates_held_out_data():
    result = train_and_evaluate()
    assert result.test_size == 38
    assert result.accuracy >= 0.90
    assert len(result.confusion) == 3
    assert all(sum(row) > 0 for row in result.confusion)
    assert "setosa" in result.report
    assert "versicolor" in result.report
    assert "virginica" in result.report
