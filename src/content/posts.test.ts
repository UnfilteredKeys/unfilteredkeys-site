import { describe, expect, it } from "vitest";
import { sortedPosts } from "./posts";

describe("blog ordering", () => {
  it("lists the second December 5 post ahead of the first post on the same date", () => {
    const list = sortedPosts();
    expect(list[0]?.slug).toBe("va-loan-military-allotment");
    expect(list[0]?.date).toBe("2026-12-05");
    expect(list.findIndex((post) => post.slug === "va-loan-denied-manual-underwrite")).toBeGreaterThan(0);
  });
});