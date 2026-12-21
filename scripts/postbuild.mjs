// Removes the placeholder page Next.js needs when there are no articles yet.
import fs from "node:fs";
fs.rmSync("out/resources/_none", { recursive: true, force: true });
fs.rmSync("out/glossary/_none", { recursive: true, force: true });
