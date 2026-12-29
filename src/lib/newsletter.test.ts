import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SCL_CONNECT_NEWSLETTER_URL, verifiedNewsletterUrl } from "./newsletter";

describe("newsletter signup address", () => {
  it("uses Shalanda’s verified public newsletter opt-in without visitor parameters", () => {
    expect(SCL_CONNECT_NEWSLETTER_URL).toBe("https://connect.securechoicelending.com/f/the-mortgage-brief");
    expect(verifiedNewsletterUrl()).toBe(SCL_CONNECT_NEWSLETTER_URL);
  });

  it("accepts a specific https page on SCL Connect", () => {
    expect(verifiedNewsletterUrl("https://connect.securechoicelending.com/newsletter/shalanda-smith")).toBe(
      "https://connect.securechoicelending.com/newsletter/shalanda-smith",
    );
  });

  it.each([
    ["empty", ""],
    ["email parameter", "https://connect.securechoicelending.com/f/the-mortgage-brief?email=test@example.com"],
    ["tracking parameter", "https://connect.securechoicelending.com/f/the-mortgage-brief?utm_source=site"],
    ["fragment", "https://connect.securechoicelending.com/f/the-mortgage-brief#email=test@example.com"],
    ["not https", "http://connect.securechoicelending.com/newsletter/shalanda-smith"],
    ["no scheme", "connect.securechoicelending.com/newsletter/shalanda-smith"],
    ["corporate site", "https://securechoicelending.com/newsletter"],
    ["www host", "https://www.connect.securechoicelending.com/newsletter"],
    ["lookalike host", "https://connect.securechoicelending.com.example.com/newsletter"],
    ["host as username", "https://connect.securechoicelending.com@example.com/newsletter"],
    ["trailing dot host", "https://connect.securechoicelending.com./newsletter"],
    ["custom port", "https://connect.securechoicelending.com:8443/newsletter"],
    ["old provider", "https://app.kit.com/forms/7605449/subscriptions"],
    ["home page", "https://connect.securechoicelending.com"],
    ["home page with slash", "https://connect.securechoicelending.com/"],
    ["home page with query", "https://connect.securechoicelending.com/?newsletter=1"],
    ["generic profile", "https://connect.securechoicelending.com/go/shalanda-smith"],
    ["profile with anchor", "https://connect.securechoicelending.com/go/shalanda-smith#newsletter"],
    ["booking calendar", "https://connect.securechoicelending.com/book/discovery-call"],
    ["referral partner invite", "https://connect.securechoicelending.com/invite/2066dd40"],
    ["home equity report", "https://connect.securechoicelending.com/equity-iq/join/2066dd40"],
    ["script address", "javascript:alert(1)"],
    ["embedded space", "https://connect.securechoicelending.com/news letter"],
  ])("rejects %s", (_label, value) => {
    expect(verifiedNewsletterUrl(value)).toBeNull();
  });
});

describe("old newsletter provider", () => {
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) return files(path);
      return /\.(tsx?|css|html|txt|mjs|toml)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
    });

  it("is not referenced anywhere the site ships from", () => {
    const sources = [...files("src"), ...files("public"), "index.html", "netlify.toml"];
    const offenders = sources.filter((path) => /app\.kit\.com|convertkit|formkit|ck\.page|kit-submit/i.test(readFileSync(path, "utf8")));
    expect(offenders).toEqual([]);
  });
});
