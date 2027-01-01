import fs from "node:fs";
import path from "node:path";

function checkPackageJson(projectPath = process.cwd()) {
    const packagePath = path.join(projectPath, "package.json");

    if (!fs.existsSync(packagePath)) {
        return {
            valid: false,
            message: "package.json file not found."
        };
    }

    try {
        const content = fs.readFileSync(packagePath, "utf8");
        const packageData = JSON.parse(content);

        if (
            typeof packageData !== "object" ||
            packageData === null ||
            Array.isArray(packageData)
        ) {
            return {
                valid: false,
                message: "package.json has an invalid format."
            };
        }

        if (
            typeof packageData.name !== "string" ||
            packageData.name.trim() === ""
        ) {
            return {
                valid: false,
                message: "Package name is missing or invalid."
            };
        }

        return {
            valid: true,
            message: "package.json is valid.",
            name: packageData.name
        };

    } catch (error) {
        return {
            valid: false,
            message: "package.json contains invalid JSON or could not be read."
        };
    }
}

export { checkPackageJson };