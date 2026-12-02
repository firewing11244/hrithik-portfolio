---
order: 1
title: "Robot Execution Failure Diagnosis"
roleOrContext: "SIT723 / SIT792 Research"
status: "Completed Research"
category: "research"
stack: ["Python", "Random Forest", "GenAI", "UCI Force/Torque"]
metricLabel: "5-Fold CV (n=88)"
metricValue: "96.6% Acc · 0.965 F1"
problem: "Physical robots generate multi-axis force and torque streams during manipulation; diagnosing failure modes (slippage, collision, obstruction) quickly is critical for recovery."
approach: "Engineered temporal features from UCI force/torque telemetry and trained a Random Forest classifier, benchmarked against a GenAI classifier on classification accuracy and explainability."
contribution: "Individual research coursework: designed temporal feature extraction, ran comparative experiments (n=18), executed 5-fold cross-validation (n=88), and analyzed confusion matrices."
result: "On the 18-example comparative eval, temporal Random Forest scored 94.4% vs. 55.6% for GenAI. In a separate 5-fold CV (n=88), Random Forest achieved 96.6% mean accuracy and 0.965 mean macro F1."
summary: "Benchmarked GenAI vs. temporal-feature Random Forest for classifying and explaining robot execution failures on UCI force/torque telemetry."
highlights:
  - "Comparative evaluation (n=18): Temporal Random Forest scored 94.4% accuracy vs. 55.6% for the GenAI classifier."
  - "Separate 5-fold cross-validation (n=88): Random Forest achieved 96.6% mean accuracy and 0.965 mean macro F1."
---

## Problem Statement

Robots operating in physical environments produce multi-axis **force and torque telemetry** across grasp, assembly, and transfer motions. Detecting *when* an execution fails—and classifying *why* (e.g., collision, obstruction, or lost grip)—is essential for reliable recovery.

This research project (**SIT723 / SIT792** at Deakin University) evaluated whether **Generative AI (LLMs)** could classify and explain raw/processed **UCI Robot Execution Failures** force/torque data compared with classical **temporal-feature Random Forest** models.

## Experimental Results (Two Separate Evaluation Configurations)

> **Methodology Note:** The 18-example comparative evaluation and the 88-example five-fold cross-validation are two distinct evaluation setups. They are reported separately below and are not claimed to be independent, non-overlapping held-out splits unless established in the underlying study report.

| Experiment | Scope | Random Forest (Temporal Features) | GenAI Classifier |
| :--- | :--- | :--- | :--- |
| **Comparative Evaluation** | `n = 18` examples | **94.4%** accuracy | **55.6%** accuracy |
| **Five-Fold Cross-Validation** | `n = 88` examples | **96.6%** mean accuracy · **0.965** mean macro F1 | *Not evaluated in 5-fold CV* |

## Approach & Error Analysis

- **Temporal Feature Engineering:** Extracted summary and temporal dynamics from multi-axis force/torque sequences rather than feeding raw unaggregated streams directly.
- **Diagnostics:** Evaluated class-level errors via confusion matrices across folds to identify failure categories prone to overlap.
- **Hybrid Role for GenAI:** While GenAI struggled to classify subtle numeric telemetry patterns (`55.6%` on `n=18`), it remains useful *downstream* to translate deterministic ML predictions into human-readable explanations for operators.

## Limitations & Next Steps

- Dataset size (`n=88` in CV; `n=18` in head-to-head comparison) is small, meaning results demonstrate feasibility on UCI benchmarks rather than broad factory generalization.
- Confusion matrix and feature-importance plots from the research report are scheduled to be attached once cleared for public display.
