const caesarCipher = (string, shift) => {
    const strArray = [];
    for(const char of string) {  
        if (isLetter(char)) {
            strArray.push(shiftChar(char, shift));
            continue;
        }
        strArray.push(char);
    };
    return strArray.join("");
}

const isLetter = (char) => {
    const code = char.charCodeAt(0);
    return (
        (code >= 65 && code <= 90) || // uppercase letters
        (code >= 97 && code <= 122)
    ); // lowercase letters
}

const shiftChar = (char, shift) => {
    const code = char.charCodeAt(0);
    if (isUppercase(code)) {
        return String.fromCharCode((((code - 65) + shift) % 26) + 65);
    } else {
        return String.fromCharCode((((code - 97) + shift) % 26) + 97);
    }   
}

const isUppercase = (code) => {
    return (code >= 65 && code <= 90);
}

export { caesarCipher };