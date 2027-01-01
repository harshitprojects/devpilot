import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { checkScripts } from "../lib/script-check.js";

function createTestProject(t) {
    const projectPath = fs.mkdtempSync(
        path.join(os.tmpdir(), "devpilot-test-")
    );

    t.after(() => {
        fs.rmSync(projectPath, { recursive: true, force: true });
    });

    return projectPath;
}

test("detects available scripts", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({
            scripts: {
                test: "node --test",
                start: "node index.js"
            }
        })
    );

    const result = checkScripts(projectPath);

    assert.equal(result.valid, true);
    assert.equal(result.scripts.test, "node --test");
    assert.equal(result.scripts.start, "node index.js");
    assert.deepEqual(result.missing, []);
});

test("detects missing package.json", (t) => {
    const projectPath = createTestProject(t);

    const result = checkScripts(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "package.json file not found.");
});

test("detects invalid package.json", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        "{ invalid json }"
    );

    const result = checkScripts(projectPath);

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

    const result = checkScripts(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "package.json has an invalid format.");
});

test("detects invalid scripts format", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({
            scripts: "invalid"
        })
    );

    const result = checkScripts(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Scripts have an invalid format.");
});

test("detects invalid script command", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({
            scripts: {
                test: ""
            }
        })
    );

    const result = checkScripts(projectPath);

    assert.equal(result.valid, false);
    assert.equal(
        result.message,
        "One or more scripts have an invalid command."
    );
});