DevPilot

Project Setup Doctor — A local-first Node.js project diagnostic CLI.

DevPilot helps developers identify common Node.js project setup and configuration issues through simple command-line checks.

Features

- Check Node.js and npm environment.
- Validate "package.json".
- Detect missing dependencies.
- Check package scripts.
- Detect ".env" and ".env.example" files.
- Detect supported lockfiles.
- Run a complete project diagnostic.
- Automated tests using Node.js test runner.

Requirements

- Node.js 20 or later
- npm

Installation

Clone or download this project, then open its directory in the terminal.

Install the CLI globally for local development:

npm link

Available Commands

Command| Description
"devpilot hello"| Show welcome message
"devpilot version"| Show DevPilot version
"devpilot env"| Check Node.js and npm
"devpilot check"| Check package.json
"devpilot deps"| Check dependencies
"devpilot scripts"| Check package scripts
"devpilot envfile"| Check environment files
"devpilot lockfile"| Check lockfiles
"devpilot doctor"| Run complete diagnostics
"devpilot help"| Show available commands

Usage

Open the terminal inside your Node.js project directory and run:

devpilot doctor

DevPilot will run its available diagnostic checks and display the results.

Run Tests

To run the automated test suite:

npm test

Current Limitations

- Dependency checking currently verifies whether dependency folders exist.
- Missing ".env" files are not necessarily errors because many projects do not require them.
- Script recommendations may vary depending on the type of Node.js project.
- DevPilot currently reports issues rather than automatically modifying project files.

Project Structure

devpilot/
├── bin/
│   └── devpilot.js
├── lib/
│   ├── environment-check.js
│   ├── package-check.js
│   ├── dependency-check.js
│   ├── script-check.js
│   ├── env-check.js
│   └── lockfile-check.js
├── test/
├── index.js
├── package.json
├── package-lock.json
└── README.md

Project Status

DevPilot is under development. Its current CLI commands and automated tests are working.

---

DevPilot — Project Setup Doctor