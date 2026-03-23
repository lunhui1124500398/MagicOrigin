# MagicOrigin

MagicOrigin is an Electron desktop app for chemistry-oriented scientific plotting. The repository is now closed out for Phase 1: scaffold, environment setup, Git hygiene, and test runners are in place so Phase 2 feature work can start on a stable base.

## Current stack

- Electron + Vite + React + TypeScript
- Plotly.js for chart rendering
- AG Grid for spreadsheet-style data views
- Zustand for app state
- Vitest + Testing Library for unit tests
- Playwright for Electron smoke tests
- Python 3.11 environment for future fitting/export services

## Project layout

```text
MagicOrigin/
├─ src/
│  ├─ main/          # Electron main process
│  ├─ preload/       # Safe preload bridge
│  ├─ renderer/      # React renderer
│  ├─ python/        # Planned Python backend helpers
│  └─ shared/        # Types shared across processes
├─ tests/
│  ├─ unit/
│  └─ e2e/
├─ resources/
│  └─ sample-data/
├─ environment/
└─ mdsave/
```

## Prerequisites

- Node.js 22+
- npm 10+
- Conda with a `MagicOrigin` environment using Python 3.11

## Install and run

```powershell
npm install
npm run dev
```

## Test and validate

```powershell
npm run lint
npm run typecheck
npm run test:unit
npm run test:e2e
```

If Playwright browsers are missing on a new machine:

```powershell
npm run test:e2e:install
```

## Python environment

This repo includes:

- `environment/MagicOrigin.environment.yml`
- `src/python/requirements.txt`

Example setup:

```powershell
conda env create -f environment\MagicOrigin.environment.yml
conda activate MagicOrigin
pip install -r src\python\requirements.txt
```

## Git workflow

The repository is initialized with Git. A simple starting workflow is:

```powershell
git status
git add .
git commit -m "Phase 1 scaffold completion"
```

## Next milestone

Phase 2 will focus on:

1. Main layout shell
2. Data table and multi-sheet state
3. CSV import flow
4. Chart panel and toolbar skeleton
