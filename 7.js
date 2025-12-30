function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// 🔹 Function to be debounced
function search(query) {
  console.log(`Searching for "${query}" at ${new Date().toLocaleTimeString()}`);
}

// 🔹 Create debounced function (1 second delay)
const debouncedSearch = debounce(search, 1000);

// 🔹 Simulate rapid calls
console.log("Typing started...");

debouncedSearch("H");
setTimeout(() => debouncedSearch("He"), 200);
setTimeout(() => debouncedSearch("Hel"), 400);
setTimeout(() => debouncedSearch("Hell"), 600);
setTimeout(() => debouncedSearch("Hello"), 800);