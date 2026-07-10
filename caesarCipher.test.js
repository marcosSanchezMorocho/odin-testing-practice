import { caesarCipher } from "./caesarCipher.js";

it ("Ciphers by the correct amount", () => {
    expect(caesarCipher("test", 2)).toMatch(/vguv/);
})

it ("Ciphers keeping correct letter case", () => {
    expect(caesarCipher("HeLLo", 3)).toMatch(/KhOOr/);
})

it ("Ciphers keeping puntuation", () => {
    expect(caesarCipher('Hello, World!', 3)).toMatch(/Khoor, Zruog!/);
})

it ("Ciphers by wrapping around the alphabet", () => {
    expect(caesarCipher("xYz", 3)).toMatch(/aBc/);
})