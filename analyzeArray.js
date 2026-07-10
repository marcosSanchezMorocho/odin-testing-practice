function analyzeArray (arr) {
    if (!arr.length)  {
        throw new Error("ERROR: Empty array");
    }
    const minimum = Math.min(...arr);
    const maximum = Math.max(...arr);
    let total = 0;
    arr.forEach(element => {
        total += element;
    });
    const avg = total/arr.length;
    console.log({
        average: avg,
        min: minimum,
        max: maximum,
        length: arr.length
    });
    return {
        average: avg,
        min: minimum,
        max: maximum,
        length: arr.length
    }
}

export { analyzeArray };