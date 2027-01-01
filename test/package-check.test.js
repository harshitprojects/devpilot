import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { checkPackageJson } from "../lib/package-check.js";

function createTestProject(t) {
    const projectPath = fs.mkdtempSync(
        path.join(os.tmpdir(), "devpilot-test-")
    );

    t.after(() => {
        fs.rmSync(projectPath, { recursive: true, force: true });
    });

    return projectPath;
}

test("detects valid package.json", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({ name: "test-project" })
    );

    const result = checkPackageJson(projectPath);

    assert.equal(result.valid, true);
    assert.equal(result.name, "test-project");
});

test("detects missing package.json", (t) => {
    const projectPath = createTestProject(t);

    const result = checkPackageJson(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "package.json file not found.");
});

test("detects invalid package.json", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        "{ invalid json }"
    );

    const result = checkPackageJson(projectPath);

    assert.equal(result.valid, false);
    assert.equal(
        result.message,
        "package.json contains invalid JSON or could not be read."
    );
});

test("detects invalid package format", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify([])
    );

    const result = checkPackageJson(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "package.json has an invalid format.");
});

test("detects missing package name", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({})
    );

    const result = checkPackageJson(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Package name is missing or invalid.");
});

test("detects invalid package name type", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({ name: 123 })
    );

    const result = checkPackageJson(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Package name is missing or invalid.");
});