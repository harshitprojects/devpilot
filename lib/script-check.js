import fs from "node:fs";
import path from "node:path";

function checkScripts(projectPath = process.cwd()) {
    const packagePath = path.join(projectPath, "package.json");

    if (!fs.existsSync(packagePath)) {
        return {
            valid: false,
            scripts: {},
            missing: [],
            message: "package.json file not found."
        };
    }

    try {
        const packageData = JSON.parse(
            fs.readFileSync(packagePath, "utf8")
        );

        if (
            typeof packageData !== "object" ||
            packageData === null ||
            Array.isArray(packageData)
        ) {
            return {
                valid: false,
                scripts: {},
                missing: [],
                message: "package.json has an invalid format."
            };
        }

        const scripts = packageData.scripts ?? {};

        if (
            typeof scripts !== "object" ||
            scripts === null ||
            Array.isArray(scripts)
        ) {
            return {
                valid: false,
                scripts: {},
                missing: [],
                message: "Scripts have an invalid format."
            };
        }

        const invalidScripts = Object.entries(scripts).some(
            ([name, command]) =>
                typeof command !== "string" ||
                command.trim() === ""
        );

        if (invalidScripts) {
            return {
                valid: false,
                scripts,
                missing: [],
                message: "One or more scripts have an invalid command."
            };
        }

        const required = ["start", "test"];

        const missing = required.filter(
            (name) => !scripts[name]
        );

        return {
            valid: true,
            scripts,
            missing,
            message: "Script check completed."
        };

    } catch (error) {
        return {
            valid: false,
            scripts: {},
            missing: [],
            message: "package.json contains invalid JSON or could not be read."
        };
    }
}

export { checkScripts };