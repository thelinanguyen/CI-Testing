# Software Testing Assignment
[![Coverage Status](https://coveralls.io/repos/github/thelinanguyen/CI-Testing/badge.svg)](https://coveralls.io/github/thelinanguyen/CI-Testing)

## Overview

This repository contains our Software Testing course assignment. The project focuses on designing and executing automated unit tests for ten selected functions from the provided JavaScript utility library.

We implemented two types of test suites:
- **Self-designed tests:** Test cases designed by the team based on the test plan from Phase 1.
- **AI-assisted tests:** Additional test cases generated with the assistance of AI for selected functions.

The purpose is to evaluate the behaviour, reliability and test coverage of the selected library functions.

## Project Structure

```text
CI-Testing/
├── .github/
│   └── workflows/
│       └── node.js.yml
├── src/
│   └── Selected library functions
├── tests/
│   ├── Self-designed/
│   └── AI-assisted/
├── jest.config.js
├── package.json
├── package-lock.json
└── README.md
```

Coverage reports are generated in the `coverage/` directory, which is excluded from Git.

## Tested Functions

The project includes tests for the following ten functions:

- `add`
- `countBy`
- `defaultTo`
- `eq`
- `filter`
- `get`
- `isEmpty`
- `reduce`
- `slice`
- `words`

The hidden `.internal` directory is excluded from the test coverage configuration.

## Requirements

- Node.js (version 20.x used in GitHub Actions)
- npm

## Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/thelinanguyen/CI-Testing.git
cd CI-Testing
npm ci
```

## Running Tests

Run all test suites:

```bash
npm test
```

Run the tests and generate a coverage report:

```bash
npm run test:coverage
```

The coverage reports are generated in the `coverage/` directory.

## Continuous Integration

GitHub Actions is used to automatically execute the test suites.

The workflow is triggered by:
- Pushes to the `main` and `feature/*` branches.
- Pull requests targeting the `main` branch.

The workflow performs the following steps:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Runs Jest tests and generates coverage reports.
5. Uploads the coverage report to Coveralls.

The Coveralls upload step uses `if: always()` so that coverage can still be submitted when the test execution step fails.

## Coverage Reporting

Coveralls is used to collect and display test coverage information.

Jest generates an LCOV report (`coverage/lcov.info`), which is uploaded to Coveralls through GitHub Actions.

## Tools

- **Jest** – JavaScript testing framework used to implement and execute unit tests.
- **GitHub Actions** – Continuous Integration service used to automate test execution.
- **Coveralls** – Service used to collect and display test coverage reports.

## Team

Tram Nguyen (Thelina) & Tiia Seppänen
