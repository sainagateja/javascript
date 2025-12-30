async function retry(fn, times) {
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (e) {
      console.log(`Attempt ${i + 1} failed`);

      if (i === times - 1) {
        throw e;
      }
    }
  }
}

// 🔹 Example async function that fails initially
let attemptCount = 0;

async function unstableTask() {
  attemptCount++;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (attemptCount < 3) {
        reject(new Error("Temporary failure"));
      } else {
        resolve("Success on attempt " + attemptCount);
      }
    }, 500);
  });
}

// 🔹 Run retry
(async () => {
  try {
    const result = await retry(unstableTask, 5);
    console.log("Result:", result);
  } catch (error) {
    console.error("Final Error:", error.message);
  }
})();