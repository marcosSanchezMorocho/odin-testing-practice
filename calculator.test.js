import {calculator} from "./calculator.js";

test("Add 2+1 equals 3",() => {
    expect(calculator.add(2, 1)).toBe(3);
})

test("Substract 2-1 equals 1",() => {
    expect(calculator.subtract(2, 1)).toBe(1);
})

test("Divide 10/2 equals 5",() => {
    expect(calculator.divide(10, 2)).toBe(5);
})

test("Can't divide by 0", () => {
    expect(() => calculator.divide(10, 0)).toThrow("Can't divide by 0");
})

test("Multiply 2x10 equals 20",() => {
    expect(calculator.multiply(2, 10)).toBe(20);
})
