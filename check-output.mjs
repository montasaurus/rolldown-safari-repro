import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const assetsDir = new URL("./dist/assets/", import.meta.url);
const entryFile = readdirSync(assetsDir).find((file) => file.endsWith(".js"));

if (!entryFile) {
	throw new Error("No built asset found in dist/assets");
}

const contents = readFileSync(join(assetsDir.pathname, entryFile), "utf8");
const needle = "`expression`in";

if (!contents.includes(needle)) {
	throw new Error(`Expected to find ${needle} in ${entryFile}`);
}

console.log(`Found ${needle} in ${entryFile}`);
