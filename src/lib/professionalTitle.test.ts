import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Shalanda's confirmed title is "Senior Loan Originator" at Secure Choice Lending, a brokerage.
// She is never described personally as a broker, a brokerage owner or a founder.
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const files = [
  ...walk("src").filter((f) => /\.(ts|tsx)$/.test(f) && !/\.test\.tsx?$/.test(f)),
  "index.html",
  "public/llms.txt",
  "public/links.html.html",
];

// Generic industry advice and form or account wording that is not about Shalanda.
const allowed = [/ask an independent broker to quote the same loan/, /name="brokerage"/, /brokerage and retirement accounts/];

describe("professional title", () => {
  it("never calls Shalanda a broker, and uses brokerage only for Secure Choice Lending", () => {
    const hits = files.flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .filter((line) => /\bbrokers?\b|\bfounder\b/i.test(line) || (/brokerage/i.test(line) && !/Secure Choice Lending|50\+ lenders/.test(line)))
        .filter((line) => !allowed.some((ok) => ok.test(line)))
        .map((line) => `${file}: ${line.trim().slice(0, 120)}`),
    );
    expect(hits).toEqual([]);
  });

  it("gives the exact title in structured data and on the links page", () => {
    expect(readFileSync("index.html", "utf8")).toContain('"jobTitle": "Senior Loan Originator"');
    expect(readFileSync("src/pages/blog/BlogPost.tsx", "utf8")).toContain('jobTitle: "Senior Loan Originator"');
    expect(readFileSync("public/links.html.html", "utf8")).toMatch(/Shalanda Smith <span class="sep" aria-hidden="true">\|<\/span> <span class="role">Senior Loan Originator<\/span>/);
  });
});
