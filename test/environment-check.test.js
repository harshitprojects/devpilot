import test from "node:test";
import assert from "node:assert/strict";

import { checkEnvironment } from "../lib/environment-check.js";

test("detects Node.js version", () => {
    const result = checkEnvironment();

    assert.equal(typeof result.node, "string");
    assert.ok(result.node.startsWith("v"));
});

test("detects npm version or reports not detected", () => {
    const result = checkEnvironment();

    assert.equal(typeof result.npm, "string");
    assert.ok(result.npm.length > 0);
});