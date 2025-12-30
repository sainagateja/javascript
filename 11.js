
function update(obj, path, value) {
  if (path.length === 0) return value;

  const [key, ...rest] = path;

  return {
    ...obj,
    [key]: update(obj[key], rest, value)
  };
}

// 🔹 Original object
const state = {
  user: {
    profile: {
      name: "teja",
      age: 24
    },
    settings: {
      theme: "dark"
    }
  }
};

// 🔹 Update path
const updatedState = update(state, ["user", "profile", "age"], 23);

// 🔹 Output
console.log("Original State:");
console.log(state);

console.log("\nUpdated State:");
console.log(updatedState);
