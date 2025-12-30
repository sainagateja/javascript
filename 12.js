function sum(x) {
  let total = x;

  return function next(y) {
    if (y === undefined) return total;
    total += y;
    return next;
  };
}

// 🔹 Usage examples
const result1 = sum(1)(2)(3)(4)();
const result2 = sum(10)(20)(30)();
const result3 = sum(5)();

// 🔹 Output
console.log("sum(1)(2)(3)(4)() =", result1);
console.log("sum(10)(20)(30)() =", result2);
console.log("sum(5)() =", result3);