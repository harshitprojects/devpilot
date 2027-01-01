import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cliPath = fileURLToPath(
    new URL("../bin/devpilot.js", import.meta.url)
);

test("doctor command runs successfully", () => {
    const result = spawnSync(
        process.execPath,
        [cliPath, "doctor"],
        {
            encoding: "utf8"
        }
    );

    assert.equal(result.status, 0);
    assert.match(result.stdout, /Diagnostic Complete/i);
});