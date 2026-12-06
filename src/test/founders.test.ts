import { describe, expect, it } from "vitest";
import { ALL_FOUNDERS } from "@/data/founders";

describe("founder profiles", () => {
  it("lists Videsh Pawar as a founder with his supplied portrait", () => {
    const videsh = ALL_FOUNDERS.find((person) => person.name === "Videsh Pawar");

    expect(videsh?.role).toBe("Founder");
    expect(videsh?.img).toContain("Videsh_Pawar.jpeg");
  });
});