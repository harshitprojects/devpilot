import fs from "node:fs";
import path from "node:path";

function checkEnv(projectPath = process.cwd()) {
    const envPath = path.join(projectPath, ".env");
    const examplePath = path.join(projectPath, ".env.example");

    try {
        const envExists =
            fs.existsSync(envPath) &&
            fs.statSync(envPath).isFile();

        const exampleExists =
            fs.existsSync(examplePath) &&
            fs.statSync(examplePath).isFile();

        return {
            envExists,
            exampleExists,
            valid: true,
            message: envExists
                ? ".env file found."
                : ".env file not found. It may not be required."
        };

    } catch (error) {
        return {
            envExists: false,
            exampleExists: false,
            valid: false,
            message: "Unable to check environment configuration files."
        };
    }
}

export { checkEnv };