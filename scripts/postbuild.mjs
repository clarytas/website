// Removes the placeholder page Next.js needs when there are no articles yet.
import fs from "node:fs";
fs.rmSync("out/resources/_none", { recursive: true, force: true });
fs.rmSync("out/glossary/_none", { recursive: true, force: true });
// The Developers pages are published only when the build asks for them (lib/developers.ts).
if (process.env.NEXT_PUBLIC_DEVELOPERS !== "1") fs.rmSync("out/developers", { recursive: true, force: true });
