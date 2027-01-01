import fs from "node:fs";
import path from "node:path";

function checkLockfile(projectPath = process.cwd()) {
    const lockfileNames = [
        "package-lock.json",
        "npm-shrinkwrap.json",
        "yarn.lock",
        "pnpm-lock.yaml"
    ];

    try {
        const found = lockfileNames.filter((name) => {
            const filePath = path.join(projectPath, name);

            return (
                fs.existsSync(filePath) &&
                fs.statSync(filePath).isFile()
            );
        });

        const multiple = found.length > 1;

        return {
            valid: found.length > 0,
            found,
            multiple,
            message: found.length === 0
                ? "No lockfile found."
                : multiple
                    ? "Multiple lockfiles found."
                    : "Lockfile found."
        };

    } catch (error) {
        return {
            valid: false,
            found: [],
            multiple: false,
            message: "Unable to check lockfiles."
        };
    }
}

export { checkLockfile };