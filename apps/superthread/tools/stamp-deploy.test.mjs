import { expect, test } from "bun:test";

import { deploySha } from "./stamp-deploy.mjs";

const head = "1".repeat(40);
const built = "2".repeat(40);
const git = (...args) => {
  if (args.join(" ") === "rev-parse HEAD") return head;
  throw new Error(`unexpected git ${args.join(" ")}`);
};

test("a Wolkie build stamps the commit Wolkie built", () => {
  expect(deploySha({ WOLKIE_COMMIT_SHA: built }, git)).toBe(built);
});

test("a local build stamps HEAD", () => {
  expect(deploySha({}, git)).toBe(head);
});

test("a commit that is not a full SHA fails the build", () => {
  expect(() => deploySha({ WOLKIE_COMMIT_SHA: "main" }, git)).toThrow("build commit is not a full SHA");
  expect(() => deploySha({}, () => "")).toThrow("build commit is not a full SHA");
});
