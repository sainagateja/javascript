function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve(results);
      return;
    }

    promises.forEach((p, index) => {
      Promise.resolve(p)
        .then(value => {
          results[index] = value;
          completed++;

          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(error => {
          reject(error);
        });
    });
  });
}

const p1 = Promise.resolve(10);

const p2 = new Promise(resolve => {
  setTimeout(() => resolve(20), 1000);
});

const p3 = new Promise(resolve => {
  setTimeout(() => resolve(30), 500);
});

promiseAll([p1, p2, p3])
  .then(result => {
    console.log("Resolved values:", result);
  })
  .catch(error => {
    console.error("Error:", error);
  });