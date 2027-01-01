import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { checkDependencies } from "../lib/dependency-check.js";

function createTestProject(t) {
    const projectPath = fs.mkdtempSync(
        path.join(os.tmpdir(), "devpilot-test-")
    );

    t.after(() => {
        fs.rmSync(projectPath, { recursive: true, force: true });
    });

    return projectPath;
}

test("detects installed dependencies", (t) => {
    const projectPath = createTestProject(t);

    fs.mkdirSync(path.join(projectPath, "node_modules", "test-package"), {
        recursive: true
    });

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({
            dependencies: {
                "test-package": "1.0.0"
            }
        })
    );

    const result = checkDependencies(projectPath);

    assert.equal(result.valid, true);
    assert.deepEqual(result.missing, []);
});

test("detects missing dependencies", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({
            dependencies: {
                "missing-package": "1.0.0"
            }
        })
    );

    const result = checkDependencies(projectPath);

    assert.equal(result.valid, false);
    assert.deepEqual(result.missing, ["missing-package"]);
});

test("detects missing package.json", (t) => {
    const projectPath = createTestProject(t);

    const result = checkDependencies(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "package.json file not found.");
});

test("detects invalid JSON", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        "{ invalid json }"
    );

    const result = checkDependencies(projectPath);

    assert.equal(result.valid, false);
    assert.match(result.message, /invalid JSON/i);
});

test("detects invalid dependencies format", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package.json"),
        JSON.stringify({
            dependencies: "invalid"
        })
    );

    const result = checkDependencies(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Dependencies have an invalid format.");
});