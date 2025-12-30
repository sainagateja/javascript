console.log(1); // sync

Promise.resolve().then(() => {
  console.log(2); // microtask
});

setTimeout(() => {
  console.log(3); // macrotask
}, 0);

console.log(4); // sync