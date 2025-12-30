function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject("Timeout"), ms)
  );

  return Promise.race([promise, timeout]);
}

// 🔹 Example 1: Promise resolves before timeout
const fastPromise = new Promise(resolve => {
  setTimeout(() => resolve("Fast response"), 1000);
});

withTimeout(fastPromise, 2000)
  .then(result => {
    console.log("Fast promise result:", result);
  })
  .catch(error => {
    console.log("Fast promise error:", error);
  });

// 🔹 Example 2: Promise takes too long (timeout)
const slowPromise = new Promise(resolve => {
  setTimeout(() => resolve("Slow response"), 3000);
});

withTimeout(slowPromise, 1500)
  .then(result => {
    console.log("Slow promise result:", result);
  })
  .catch(error => {
    console.log("Slow promise error:", error);
  });