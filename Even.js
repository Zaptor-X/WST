function checkNumber(num) {
    if (num % 2 == 0) {
        console.log("my function Even");
    } else {
        console.log("my function Odd");
    }
}

module.exports = checkNumber(5);