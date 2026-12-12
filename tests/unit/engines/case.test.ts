import { describe, expect, it } from "vitest";
import { convertCase } from "@/engines/text/case";

describe("convertCase", () => {
  it("converts to upper and lower case", () => {
    expect(convertCase("Hello World", "upper")).toBe("HELLO WORLD");
    expect(convertCase("Hello World", "lower")).toBe("hello world");
  });

  it("converts to title and sentence case", () => {
    expect(convertCase("hello world", "title")).toBe("Hello World");
    expect(convertCase("hello. world there", "sentence")).toBe("Hello. World there");
  });

  it("converts to camelCase and PascalCase", () => {
    expect(convertCase("hello world", "camel")).toBe("helloWorld");
    expect(convertCase("hello world", "pascal")).toBe("HelloWorld");
  });

  it("converts to snake_case and kebab-case", () => {
    expect(convertCase("Hello World", "snake")).toBe("hello_world");
    expect(convertCase("Hello World", "kebab")).toBe("hello-world");
  });

  it("round-trips already-cased input", () => {
    expect(convertCase("helloWorld", "snake")).toBe("hello_world");
    expect(convertCase("hello_world", "camel")).toBe("helloWorld");
    expect(convertCase("hello-world", "pascal")).toBe("HelloWorld");
  });

  it("returns an empty string for empty input", () => {
    expect(convertCase("", "upper")).toBe("");
    expect(convertCase("   ", "camel")).toBe("");
  });
});
