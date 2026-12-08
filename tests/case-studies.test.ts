import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";

// ARMoni and Debby Drago used to play the Holoffice video, and every page played its
// own video twice (issue #40). Videos are named after their page: /videos/<page>.mp4.
const pages = listFiles("app/pages/projects", /\.vue$/);

describe("case study media", () => {
  it("finds the case study pages", () => {
    expect(pages.length).toBeGreaterThan(0);
  });

  it.each(pages.map((file) => [file]))("%s only shows its own videos, once each", (file) => {
    const page = file.split("/").pop()!.replace(/\.vue$/, "");
    const videos = [...read(file).matchAll(/src="\/videos\/([^"]+)"/g)].map((m) => m[1]!);
    expect(videos.filter((name) => !name.startsWith(page)), "videos from another project").toEqual([]);
    expect(videos.filter((name, i) => videos.indexOf(name) !== i), "videos shown twice").toEqual([]);
  });
});
