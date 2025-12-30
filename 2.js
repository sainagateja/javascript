async function runSequential(funcs) {
  const results = [];

  for (let i = 0; i < funcs.length; i++) {
    const value = await funcs[i]();
    results.push(value);
  }

  return results;
}

function task1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Task 1 done');
      resolve(10);
    }, 1000);
  });
}

function task2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Task 2 done');
      resolve(20);
    }, 1500);
  });
}

function task3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Task 3 done');
      resolve(30);
    }, 500);
  });
}

async function main() {
  console.log('Starting...');
  const results = await runSequential([task1, task2, task3]);
  console.log('Finished. Results:', results);
}

main();