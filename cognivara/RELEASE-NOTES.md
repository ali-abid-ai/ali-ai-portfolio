# Cognivara AI learning upgrade

This release adds:

- A deterministic 2–4–1 sigmoid multilayer perceptron trained on a four-point XOR teaching dataset, with a decision-surface visualisation, binary cross-entropy loss curve, training accuracy and epoch count.
- Twelve explicit module learning-outcome lists and concept-specific feedback for each quick check.
- A dated, extractive CampusCompass retrieval index covering seven public BZU webpages. Retrieved passages link to the official source; unsupported details trigger an abstention. This remains an independent prototype, not a live BZU service or connected LLM.
- Browser-based Python execution through on-demand Pyodide in a separate worker.

## Verification added

The browser smoke suite now checks neural-network loss reduction, the cited Spring 2027 admissions deadline, abstention on unsupported opening-hours questions, and execution of a Python print statement in Pyodide. Static quality checks assert the presence of the learning outcomes, trainer and official-source provenance. The neural trainer also has a dedicated JavaScript syntax check.

The XOR dataset is synthetic and tiny. Its training accuracy is not a measure of generalisation; no held-out test set is claimed for this teaching demo.
