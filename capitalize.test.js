import {capitalize} from "./capitalize.js"

test("Capitalize `test` to `Test`", () => {
    expect(capitalize("test")).toMatch(/Test/);
})