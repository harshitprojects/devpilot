import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { checkLockfile } from "../lib/lockfile-check.js";

function createTestProject(t) {
    const projectPath = fs.mkdtempSync(
        path.join(os.tmpdir(), "devpilot-test-")
    );

    t.after(() => {
        fs.rmSync(projectPath, { recursive: true, force: true });
    });

    return projectPath;
}

test("detects package-lock.json", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package-lock.json"),
        "{}"
    );

    const result = checkLockfile(projectPath);

    assert.equal(result.valid, true);
    assert.ok(result.found.includes("package-lock.json"));
});

test("detects missing lockfile", (t) => {
    const projectPath = createTestProject(t);

    const result = checkLockfile(projectPath);

    assert.equal(result.valid, false);
    assert.equal(result.message, "No lockfile found.");
});

test("detects multiple lockfiles", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "package-lock.json"),
        "{}"
    );

    fs.writeFileSync(
        path.join(projectPath, "yarn.lock"),
        ""
    );

    const result = checkLockfile(projectPath);

    assert.equal(result.valid, true);
    assert.equal(result.multiple, true);
    assert.equal(result.message, "Multiple lockfiles found.");
});

test("detects npm-shrinkwrap.json", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "npm-shrinkwrap.json"),
        "{}"
    );

    const result = checkLockfile(projectPath);

    assert.equal(result.valid, true);
    assert.ok(result.found.includes("npm-shrinkwrap.json"));
});

test("detects pnpm-lock.yaml", (t) => {
    const projectPath = createTestProject(t);

    fs.writeFileSync(
        path.join(projectPath, "pnpm-lock.yaml"),
        ""
    );

    const result = checkLockfile(projectPath);

    assert.equal(result.valid, true);
    assert.ok(result.found.includes("pnpm-lock.yaml"));
});