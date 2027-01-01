import fs from "node:fs";
import path from "node:path";

function checkDependencies(projectPath = process.cwd()) {
    const packagePath = path.join(projectPath, "package.json");
    const nodeModulesPath = path.join(projectPath, "node_modules");

    if (!fs.existsSync(packagePath)) {
        return {
            valid: false,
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
                missing: [],
                message: "package.json has an invalid format."
            };
        }

        const dependencyGroups = [
            packageData.dependencies ?? {},
            packageData.devDependencies ?? {}
        ];

        for (const group of dependencyGroups) {
            if (
                typeof group !== "object" ||
                group === null ||
                Array.isArray(group)
            ) {
                return {
                    valid: false,
                    missing: [],
                    message: "Dependencies have an invalid format."
                };
            }
        }

        const dependencies = {
            ...dependencyGroups[0],
            ...dependencyGroups[1]
        };

        const missing = Object.keys(dependencies).filter(
            (name) => !fs.existsSync(
                path.join(nodeModulesPath, name)
            )
        );

        return {
            valid: missing.length === 0,
            missing,
            message: missing.length === 0
                ? "All dependencies are installed."
                : "Some dependencies are missing."
        };

    } catch (error) {
        return {
            valid: false,
            missing: [],
            message: "package.json contains invalid JSON or could not be read."
        };
    }
}

export { checkDependencies };