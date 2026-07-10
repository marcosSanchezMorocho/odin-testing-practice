import { analyzeArray } from "./analyzeArray.js";

it ("Everything good", () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
})

it ("Empty array", () => {
    const arr = [];
    expect(() => analyzeArray(arr)).toThrow("ERROR: Empty array");
})

it ("Single element array", () => {
    expect(analyzeArray([1])).toEqual({
        average: 1,
        min: 1,
        max: 1,
        length: 1
    })
})

it("Array with negative numbers", () => {
    expect(analyzeArray([-1, -8, -3, -4, -2, -6])).toEqual({
        average: -4,
        min: -8,
        max: -1,
        length: 6
    });
});