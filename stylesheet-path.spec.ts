/// <reference types="jest" />

import { getStylesheetBase } from "./src/utils/stylesheet-path";

describe("getStylesheetBase", () => {
  it("uses the page protocol for a custom domain", () => {
    expect(getStylesheetBase("https://status.example.com", "status.example.com")).toBe(
      "//status.example.com"
    );
  });

  it("preserves the configured base path for a custom domain", () => {
    expect(getStylesheetBase("https://example.com/status", "example.com")).toBe(
      "//example.com/status"
    );
  });

  it("leaves GitHub Pages URLs unchanged without a custom domain", () => {
    expect(getStylesheetBase("https://owner.github.io/repo")).toBe(
      "https://owner.github.io/repo"
    );
  });
});
