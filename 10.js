function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const group = item[key];
    acc[group] = acc[group] || [];
    acc[group].push(item);
    return acc;
  }, {});
}

// 🔹 Sample array
const people = [
  { name: "Teja", role: "Developer", city: "Hyderabad" },
  { name: "Ramya", role: "Designer", city: "Delhi" },
  { name: "Varun", role: "Developer", city: "chennai" },
  { name: "kavitha", role: "Designer", city: "Mumbai" }
];

// 🔹 Group by role
const groupedByRole = groupBy(people, "role");

// 🔹 Output
console.log(groupedByRole);