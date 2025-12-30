class Cache {
  constructor() {
    this.store = {};
  }

  set(key, value, ttl) {
    const expiry = Date.now() + ttl;
    this.store[key] = { value, expiry };
  }

  get(key) {
    const data = this.store[key];
    if (!data) return null;

    if (Date.now() > data.expiry) {
      delete this.store[key];
      return null;
    }

    return data.value;
  }
}

const cache = new Cache();

cache.set("user", { name: "Shaik", role: "Developer" }, 2000);
cache.set("token", "abc123", 1000);

console.log("User (immediate):", cache.get("user"));
console.log("Token (immediate):", cache.get("token"));

setTimeout(() => {
  console.log("Token after 1.5s:", cache.get("token"));
  console.log("User after 1.5s:", cache.get("user"));
}, 1500);

setTimeout(() => {
  console.log("User after 2.5s:", cache.get("user"));
}, 2500);