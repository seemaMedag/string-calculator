const { add } = require("./calculator"); // ✅ Proper import

test("returns 0 for empty string", () => {
  expect(add("")).toBe(0);
});

test("returns number for single input", () => {
  expect(add("1")).toBe(1);
});

test("returns sum for two numbers", () => {
  expect(add("1,5")).toBe(6);
});

test("returns sum for multiple numbers", () => {
  expect(add("1,2,3,4")).toBe(10);
});

test("handles new line delimiter", () => {
  expect(add("1\n2,3")).toBe(6);
});

test("supports custom delimiter", () => {
  expect(add("//;\n1;2")).toBe(3);
});

test("throws error for negative numbers", () => {
  expect(() => add("1,-2")).toThrow("negative numbers not allowed -2");
});

test("shows all negative numbers in error", () => {
  expect(() => add("2,-4,-9")).toThrow("negative numbers not allowed -4,-9");
});
