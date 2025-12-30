async function process(str) {
  const trimmed = str.trim();
  const upper = trimmed.toUpperCase();
  const reversed = upper.split("").reverse().join("");
  return reversed;
}

// 🔹 Test the function
(async () => {
  const input = "  hello world  ";

  console.log("Input:", `"${input}"`);

  const result = await process(input);

  console.log("Output:", result);
})();