import assert from "node:assert/strict";
import { test } from "node:test";
import { shrinkToFit } from "./photos.ts";

/** Pretends to encode a photo, giving each attempt the next size in bytes. */
function fakeEncoder(sizes: number[]) {
  const tried: [number, number][] = [];
  const encode = async (maxEdge: number, quality: number) => {
    tried.push([maxEdge, quality]);
    return new Blob(["x".repeat(sizes[tried.length - 1])]);
  };
  return { tried, encode };
}

test("keeps the first version that fits", async () => {
  const { tried, encode } = fakeEncoder([300, 100]);
  const blob = await shrinkToFit(encode, 100);
  assert.equal(blob?.size, 100);
  assert.deepEqual(tried, [
    [1600, 0.82],
    [1600, 0.65],
  ]);
});

test("gives up after the smallest version", async () => {
  const { tried, encode } = fakeEncoder([400, 300, 200, 101]);
  assert.equal(await shrinkToFit(encode, 100), null);
  assert.deepEqual(tried.at(-1), [1024, 0.5]);
  assert.equal(tried.length, 4);
});
