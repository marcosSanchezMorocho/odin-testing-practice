import {reverseString} from "./reverseString.js";

test("Reverse 'test' to 'tset'" , () => {
    expect(reverseString("test")).toMatch(/tset/);
})