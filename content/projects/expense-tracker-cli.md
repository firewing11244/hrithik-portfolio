---
order: 3
title: "Expense Tracker CLI"
roleOrContext: "Personal Project"
status: "Completed"
category: "engineering"
stack: ["Python", "JSON", "pytest", "Layered CLI"]
github: "https://github.com/firewing11244/expense-tracker"
problem: "Personal CLI utilities often tangle I/O, validation, and storage into monolithic scripts that are hard to test or extend."
approach: "Defined clear functional requirements first and structured a layered Python application separating models, JSON storage, business logic, and CLI presentation."
contribution: "Sole developer: scoped requirements, designed the 4-layer architecture using AI-assisted workflows, and built the test suite."
result: "Delivered add/view/delete operations, category/date filters, spending summaries, JSON persistence, and 31 passing pytest tests (per project CV)."
summary: "Layered Python CLI expense tracker (models, storage, logic, CLI) with JSON persistence and 31 passing pytest tests."
highlights:
  - "Separated cleanly into four layers: models, storage, logic, and CLI with JSON persistence."
  - "Supports add/view/delete, category and date filtering, spending summaries, and 31 passing pytest tests."
---

## Architecture

Scoped from written requirements into a modular **4-layer Python CLI**:

* `models` — Data structures and input validation for expense records (`models.py`).
* `storage` — JSON file read/write persistence layer (`storage.py`).
* `tracker` — Category filtering, date-range queries, and spending summaries (`tracker.py`).
* `cli` — Command-line interface and argument handling (`cli.py`).

## Verification & Evidence

* Built using structured AI-assisted development workflows.
* Repository test suite (`tests/test_models.py`, `tests/test_storage.py`, `tests/test_tracker.py`) contains **31 unit tests** (`10 + 7 + 14`) verified in `firewing11244/expense-tracker`. Raw terminal screenshot/output pending upload.
