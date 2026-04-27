const { isValidHexColor, formatColorName } = require("../public/js/colorUtils");

test("validates proper hex colors", () => {
  expect(isValidHexColor("#FFFFFF")).toBe(true);
  expect(isValidHexColor("#000000")).toBe(true);
  expect(isValidHexColor("blue")).toBe(false);
  expect(isValidHexColor("#FFF")).toBe(false);
});

test("formats color names correctly", () => {
  expect(formatColorName("  Red  ")).toBe("red");
});
