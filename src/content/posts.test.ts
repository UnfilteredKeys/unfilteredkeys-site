import { describe, expect, it } from "vitest";
import { sortedPosts } from "./posts";

describe("blog ordering", () => {
  it("lists the newest post first and keeps the December 5 posts in their existing order", () => {
    const list = sortedPosts();
    expect(list[0]?.slug).toBe("va-new-construction-vs-renovation-loan");
    expect(list[0]?.date).toBe("2026-12-15");
    expect(list.findIndex((post) => post.slug === "va-loan-military-allotment")).toBeLessThan(list.findIndex((post) => post.slug === "va-loan-denied-manual-underwrite"));
  });
});