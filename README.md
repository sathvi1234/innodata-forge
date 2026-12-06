# CodeForge Autopilot

**An AI-powered Coding Task Factory that transforms approved open-source repositories into structured, reproducible feature-development coding tasks.**

Live site: https://codeforge-autopilot.ai.studio/

[Overview](#overview) · [Features](#features) · [Architecture](#system-architecture) · [Tech Stack](#technology-stack) · [Setup](#installation-and-setup) · [Task Format](#harbor-task-format) · [Validation](#validation) · [Repositories](#target-repositories) · [Roadmap](#limitations-and-future-scope) · [Contributing](#contributing) · [License](#license)

---

## Overview

### The Problem

Building high-quality coding evaluation tasks by hand is slow and hard to standardize. A single task requires:

- Understanding an unfamiliar codebase
- Designing a realistic feature requirement
- Writing a reference implementation
- Authoring feature tests and regression tests
- Verifying behavior before and after the change
- Packaging everything in a consistent, reproducible format

### The Solution

CodeForge Autopilot structures this process into a single workflow: analyze an approved repository, discover feature candidates, generate task instructions, prepare a reference solution, generate tests, package the result in a Harbor-compatible layout, and validate it.

### Objectives

- Reduce manual effort in creating coding evaluation tasks
- Pin every task to a baseline commit for reproducibility
- Separate feature tests (`fail_to_pass`) from regression tests (`pass_to_pass`)
- Produce packages in a consistent, Harbor-compatible structure

### Intended Users

- Benchmark and evaluation engineers
- Researchers building coding-task datasets
- Open-source maintainers curating task suites

### Key Differentiators

- End-to-end pipeline, from repository to validated task package
- Baseline-commit pinning for reproducible tasks
- Explicit split between feature and regression test sets
- Standardized Harbor-compatible output

---

## Features

| Area | Description |
|------|-------------|
| **Repository Intelligence** | Structure inspection, source indexing, baseline commit capture, dependency and test discovery |
| **Feature Discovery** | Identify feature candidates, organize them, evaluate diversity |
| **Task Generation** | Feature instructions, reference solutions, implementation requirements |
| **Test Generation** | Feature tests, regression tests, `fail_to_pass.json`, `pass_to_pass.json` |
| **Harbor Packaging** | `instruction.md`, `task.toml`, `solution/`, `tests/`, `environment/Dockerfile` |
| **Validation** | Baseline, feature-test, regression-test, NOP, and Oracle evaluation |

> **Status note:** The areas above describe the intended scope of the project. Before release, confirm each one against the current codebase and move anything not yet implemented into the [roadmap](#limitations-and-future-scope).

---

## System Architecture

```mermaid
flowchart TD
    A["Approved Repository"] --> B["Repository Analyzer"]
    B --> C["Feature Discovery"]
    C --> D["Task Generation"]
    D --> E["Reference Solution"]
    E --> F["Test Generation"]
    F --> G["Harbor Packaging"]
    G --> H["Validation"]
    H --> I["Evaluation Reports"]
```

| Stage | Role |
|-------|------|
| Repository Analyzer | Inspects structure, captures the baseline commit, discovers dependencies and existing tests |
| Feature Discovery | Proposes and organizes candidate features for task creation |
| Task Generation | Writes the task instruction and implementation requirements |
| Reference Solution | Produces the patch that implements the feature |
| Test Generation | Creates feature and regression tests and the JSON test lists |
| Harbor Packaging | Assembles the task directory in Harbor layout |
| Validation | Runs baseline, NOP, and Oracle checks |
| Evaluation Reports | Summarizes validation outcomes |

### Workflow

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Tool as CodeForge Autopilot
    participant Repo as Target Repository
    participant Pkg as Task Package
    participant Val as Validation

    Dev->>Tool: Select approved repository
    Tool->>Repo: Clone and capture baseline commit
    Tool->>Repo: Analyze structure and tests
    Tool->>Tool: Discover feature candidates
    Tool->>Pkg: Generate instruction, solution, tests
    Tool->>Pkg: Assemble Harbor layout
    Dev->>Val: Validate package
    Val-->>Dev: Evaluation reports
```

---

## Technology Stack

| Technology | Purpose |
|-----------|---------|
| Python 3.12 | Core language |
| Git | Baseline commit capture and repository handling |
| Harbor 0.25.x | Task format and evaluation |
| pytest | Test execution |
| Docker | Reproducible task environments |
| Click | Command-line interface |
| Pydantic | Data models and validation |
| YAML, JSON, TOML | Configuration and data formats |
| React, TypeScript, Tailwind CSS | Web interface |

> Remove any row that is not present in `pyproject.toml`, Dockerfiles, or the frontend configuration.

---

## Installation and Setup

### Prerequisites

- Windows 10/11 with PowerShell
- Python 3.12
- Git
- Docker Desktop (for Harbor task environments)

### Install

```powershell
git clone <your-repository-url>
cd <repository-folder>

python -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
python -m pip install -e .
```

If PowerShell blocks script execution, allow it for the current session only:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

### Run

```powershell
codeforge --help
```

### Test

```powershell
python -m pytest
```

> The commands above are standard Python project steps. Confirm that the `codeforge` entry point is defined in `pyproject.toml` and that the install and test commands succeed before publishing.

---

## Usage

The intended developer workflow:

1. **Select** an approved repository.
2. **Capture** the baseline commit.
3. **Analyze** the repository structure, dependencies, and tests.
4. **Discover** feature candidates.
5. **Generate** the task instruction.
6. **Prepare** a reference solution.
7. **Create** feature and regression tests.
8. **Build** the Harbor-compatible task package.
9. **Validate** the package.
10. **Inspect** the generated reports.

A web interface is available at https://codeforge-autopilot.ai.studio/. A command reference for each step should be added here once the CLI commands are finalized.

---

## Harbor Task Format

```text
task-package/
├── instruction.md
├── task.toml
├── solution/
│   └── reference.patch
├── tests/
│   ├── test_feature.py
│   ├── test_regression.py
│   ├── fail_to_pass.json
│   └── pass_to_pass.json
└── environment/
    └── Dockerfile
```

| File | Role |
|------|------|
| `instruction.md` | Feature description given to the solver |
| `task.toml` | Task metadata and configuration |
| `solution/reference.patch` | Reference implementation used for Oracle evaluation |
| `tests/test_feature.py` | Tests for the new feature; expected to fail at baseline |
| `tests/test_regression.py` | Tests for existing behavior; expected to pass before and after |
| `tests/fail_to_pass.json` | Test IDs that must change from failing to passing |
| `tests/pass_to_pass.json` | Test IDs that must keep passing |
| `environment/Dockerfile` | Reproducible runtime environment |

### Evaluation Concepts

- **NOP evaluation:** run the tests with no changes applied. Feature tests should fail, confirming the task is not trivially satisfied.
- **Oracle evaluation:** apply the reference solution and run the tests. All `fail_to_pass` and `pass_to_pass` tests should pass.

---

## Validation

| Check | Purpose |
|-------|---------|
| Baseline | Confirm the repository state and existing test results at the pinned commit |
| Feature tests | Confirm they fail at baseline and pass with the reference solution |
| Regression tests | Confirm existing behavior is preserved |
| Package inspection | Confirm the task directory matches the Harbor layout |
| Harbor validation | Run NOP and Oracle evaluation |

Validation results, test counts, and benchmark scores will be published here once they are backed by execution logs.

---

## Target Repositories

| Repository | Language |
|-----------|----------|
| [pallets/click](https://github.com/pallets/click) | Python |
| [colinhacks/zod](https://github.com/colinhacks/zod) | TypeScript |
| [open-source-parsers/jsoncpp](https://github.com/open-source-parsers/jsoncpp) | C++ |

Support for each repository depends on the analyzer and test-runner implementation for its language.

---

## Screenshots and Demo

| View | Path |
|------|------|
| Landing page | `docs/screenshots/landing-page.png` |
| Dashboard | `docs/screenshots/dashboard.png` |
| Repository explorer | `docs/screenshots/repository-explorer.png` |
| Feature discovery | `docs/screenshots/feature-discovery.png` |
| Task generator | `docs/screenshots/task-generator.png` |
| Harbor package explorer | `docs/screenshots/package-explorer.png` |
| Validation center | `docs/screenshots/validation-center.png` |

Add the images to `docs/screenshots/` and embed them with standard Markdown image syntax. A demo video link will be added when available.

---

## Limitations and Future Scope

### Current Limitations

- Language support is limited to the target repositories listed above.
- The workflow targets a fixed set of approved repositories rather than arbitrary projects.
- Reference solution quality and test quality depend on the generation approach and should be reviewed by a person.
- Full Harbor evaluation integration may be partial; confirm against the current implementation.

### Future Scope

- More advanced feature discovery
- Better LLM-powered reference solution generation
- Automated test quality analysis
- Broader repository language support
- Full Harbor evaluation integration
- CI/CD automation
- Advanced reporting dashboard

---

## Contributing

1. Fork the repository and create a feature branch.
2. Make focused changes with clear commit messages.
3. Run the test suite before opening a pull request.
4. Open a pull request describing the change and how it was tested.

### Reporting Bugs

Open an issue with steps to reproduce, expected versus actual behavior, operating system, Python version, and relevant logs.

---

## License

A license has not been selected yet. Add a `LICENSE` file to the repository root and update this section before publishing.
