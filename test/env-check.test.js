import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { checkEnv } from "../lib/env-check.js";

function createTestProject(t) {
    const projectPath = fs.mkdtempSync(
        path.join(os.tmpdir(), "devpilot-test-")
    );

    t.after(() => {
        fs.rmSync(projectPath, { recursive: true, force: true });
    });

    return projectPath;
}

test("detects .env file", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(path.join(projectPath, ".env"), "TEST=value");

    const result = checkEnv(projectPath);

    assert.equal(result.envExists, true);
    assert.equal(result.valid, true);
});

test("detects missing .env file", (t) => {
    const projectPath = createTestProject(t);

    const result = checkEnv(projectPath);

    assert.equal(result.envExists, false);
    assert.equal(result.valid, true);
    assert.match(result.message, /may not be required/i);
});

test("detects .env.example file", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, ".env.example"),
        "TEST="
    );

    const result = checkEnv(projectPath);

    assert.equal(result.exampleExists, true);
});

test("detects both environment files", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(path.join(projectPath, ".env"), "TEST=value");
    fs.writeFileSync(path.join(projectPath, ".env.example"), "TEST=");

    const result = checkEnv(projectPath);

    assert.equal(result.envExists, true);
    assert.equal(result.exampleExists, true);
    assert.equal(result.valid, true);
});