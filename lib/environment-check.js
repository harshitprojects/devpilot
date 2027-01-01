import { execSync } from "node:child_process";

function checkEnvironment() {
    const results = {
        node: process.version,
        npm: null
    };

    try {
        results.npm = execSync("npm --version", {
            encoding: "utf8",
            windowsHide: true
        }).trim();
    } catch (error) {
        results.npm = "Not detected";
    }

    return results;
}

export { checkEnvironment };