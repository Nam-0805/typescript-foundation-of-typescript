type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
    // Error: user.age might be undefined because age is optional.
  // Use ?? to provide a default value of 0.
  const age = user.age ?? 0;
  return age >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
