import { describe, it, expect } from "@jest/globals";

describe("smoke", () => {
  it("jest corre en jsdom", () => {
    expect(typeof window).toBe("object");
    expect(document).toBeDefined();
  });
});
