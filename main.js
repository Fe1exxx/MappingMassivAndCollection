// Mapping

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// const arr = [];
// function doubleNum(num){
//     arr.push(num * 2);
// }

function print (el, index, array) { 
    console.log(el);
 }
// const result = numbers.forEach(print);
// console.log(result);

function doubleNum(num) { 
    return num * 2;
 }

const result = numbers.map(doubleNum); // [2, 4, 6, ...]
console.log(result);
console.log(numbers);
