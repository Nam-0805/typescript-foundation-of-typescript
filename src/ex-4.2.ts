function processData(data: unknown): string {


  if (typeof data === "string"){
    return data.toUpperCase();
  } else {
    return "Not a string";
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// Error: data is of type unknown.
// We cannot use toUpperCase() without checking
// whether data is a string first.
