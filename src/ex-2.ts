function sumEvenNumbers(numbers: number[]): number {
    return numbers.filter((n) => n % 2 ===0)  //ต้องกรองก่อนแล้วเอามารวม เพราะเป็น Array
    .reduce((acc,curr) => acc + curr,0);
}


console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0
