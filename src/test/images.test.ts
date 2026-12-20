import { describe, expect, it } from "vitest";
import { responsiveImageSources } from "@/lib/images";

describe("Mobile banner image delivery", () => {
  it("keeps the same original photo at high quality in every size", () => {
    const variants =
      responsiveImageSources(
        "https://images.unsplash.com/photo-original?auto=format&w=2560&q=95",
      )?.split(", ") ?? [];
    expect(variants).toHaveLength(5);
    expect(variants[0]).toContain("w=640");
    expect(variants[4]).toContain("w=2560");
    for (const variant of variants) {
      expect(variant).toContain("/photo-original?");
      expect(variant).toContain("q=95");
    }
  });
  it("does not modify uploaded project or Contact images", () => {
    expect(responsiveImageSources("/__l5e/assets-v1/original.png")).toBeUndefined();
  });
});
