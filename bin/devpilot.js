#!/usr/bin/env node

import { checkEnvironment } from "../lib/environment-check.js";
import { checkPackageJson } from "../lib/package-check.js";
import { checkDependencies } from "../lib/dependency-check.js";
import { checkScripts } from "../lib/script-check.js";
import { checkEnv } from "../lib/env-check.js";
import { checkLockfile } from "../lib/lockfile-check.js";

const command = process.argv[2];

if (command === "hello") {
    console.log("Hello! Welcome to DevPilot.");
}
else if (command === "version") {
    console.log("DevPilot version 0.1.0");
}
else if (command === "env") {
    const result = checkEnvironment();

    console.log("DevPilot Environment Check");
    console.log("-------------------------");
    console.log(`Node.js: ${result.node}`);
    console.log(`npm: ${result.npm}`);
}
else if (command === "check") {
    const result = checkPackageJson();

    console.log("DevPilot Package Check");
    console.log("----------------------");
    console.log(result.message);

    if (result.name) {
        console.log(`Project Name: ${result.name}`);
    }
}
else if (command === "deps") {
    const result = checkDependencies();

    console.log("DevPilot Dependency Check");
    console.log("-------------------------");
    console.log(result.message);

    if (result.missing.length > 0) {
        console.log("Missing dependencies:");

        for (const dependency of result.missing) {
            console.log(`- ${dependency}`);
        }
    }
}
else if (command === "scripts") {
    const result = checkScripts();

    console.log("DevPilot Script Check");
    console.log("---------------------");
    console.log(result.message);

    if (result.valid) {
        console.log("Available scripts:");

        for (const [name, scriptCommand] of Object.entries(result.scripts)) {
            console.log(`- ${name}: ${scriptCommand}`);
        }

        if (result.missing.length > 0) {
            console.log("Missing recommended scripts:");

            for (const name of result.missing) {
                console.log(`- ${name}`);
            }
        } else {
            console.log("All recommended scripts are available.");
        }
    }
}
else if (command === "envfile") {
    const result = checkEnv();

    console.log("DevPilot Environment Configuration Check");
    console.log("----------------------------------------");
    console.log(result.message);
    console.log(`.env.example: ${result.exampleExists ? "Found" : "Not found"}`);
}
else if (command === "lockfile") {
    const result = checkLockfile();

    console.log("DevPilot Lockfile Check");
    console.log("-----------------------");
    console.log(result.message);

    for (const file of result.found) {
        console.log(`- ${file}`);
    }
}
else if (command === "doctor") {
    console.log("==================================");
    console.log("       DevPilot Project Doctor");
    console.log("==================================");

    const environment = checkEnvironment();
    const packageResult = checkPackageJson();
    const dependencies = checkDependencies();
    const scripts = checkScripts();
    const envFile = checkEnv();
    const lockfile = checkLockfile();

    console.log("\n1. Environment");
    console.log(`Node.js: ${environment.node}`);
    console.log(`npm: ${environment.npm}`);

    console.log("\n2. Package Configuration");
    console.log(packageResult.message);

    if (packageResult.name) {
        console.log(`Project Name: ${packageResult.name}`);
    }

    console.log("\n3. Dependencies");
    console.log(dependencies.message);

    if (dependencies.missing.length > 0) {
        console.log(`Missing: ${dependencies.missing.join(", ")}`);
    }

    console.log("\n4. Scripts");
    console.log(scripts.message);

    if (scripts.valid) {
        for (const [name, scriptCommand] of Object.entries(scripts.scripts)) {
            console.log(`- ${name}: ${scriptCommand}`);
        }

        if (scripts.missing.length > 0) {
            console.log(`Missing recommended scripts: ${scripts.missing.join(", ")}`);
        }
    }

    console.log("\n5. Environment Configuration");
    console.log(envFile.message);
    console.log(`.env.example: ${envFile.exampleExists ? "Found" : "Not found"}`);

    console.log("\n6. Lockfile");
    console.log(lockfile.message);

    for (const file of lockfile.found) {
        console.log(`- ${file}`);
    }

    console.log("\n==================================");
    console.log("       Diagnostic Complete");
    console.log("==================================");
}
else if (command === "help" || !command) {
    console.log("Welcome to DevPilot!");
    console.log("");
    console.log("Available Commands:");
    console.log("  hello    - Welcome message");
    console.log("  version  - Show version");
    console.log("  env      - Check Node.js and npm");
    console.log("  check    - Check package.json");
    console.log("  deps     - Check dependencies");
    console.log("  scripts  - Check package scripts");
    console.log("  envfile  - Check environment configuration");
    console.log("  lockfile - Check lockfiles");
    console.log("  doctor   - Run complete project diagnostics");
    console.log("  help     - Show commands");
}
else {
    console.log(`Unknown command: ${command}`);
    console.log("Run 'devpilot help' for available commands.");
}