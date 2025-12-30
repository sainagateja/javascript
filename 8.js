function deepMerge(obj1, obj2) {
  const result = { ...obj1 };

  for (let key in obj2) {
    if (
      typeof obj2[key] === "object" &&
      obj2[key] !== null &&
      typeof result[key] === "object" &&
      result[key] !== null &&
      !Array.isArray(obj2[key])
    ) {
      result[key] = deepMerge(result[key], obj2[key]);
    } else {
      result[key] = obj2[key];
    }
  }

  return result;
}

const obj1 = {
  name: "Teja",
  age: 24,
  address: {
    city: "Hyderabad",
    pin: 500055
  },
  skills: ["JavaScript"]
};

const obj2 = {
  age: 24,
  address: {
    pin: 500002,
    country: "India"
  },
  skills: ["React"],
  role: "Developer"
};

const mergedObject = deepMerge(obj1, obj2);

console.log(mergedObject);