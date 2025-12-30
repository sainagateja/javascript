class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, fn) {
    (this.events[event] ||= []).push(fn);
  }

  emit(event, data) {
    this.events[event]?.forEach(fn => fn(data));
  }

  off(event, fn) {
    this.events[event] =
      this.events[event]?.filter(f => f !== fn);
  }
}

// 🔹 Create emitter instance
const emitter = new EventEmitter();

// 🔹 Event handlers
function listener1(data) {
  console.log("Listener 1 received:", data);
}

function listener2(data) {
  console.log("Listener 2 received:", data);
}

// 🔹 Register listeners
emitter.on("message", listener1);
emitter.on("message", listener2);

// 🔹 Emit event
console.log("Emitting event (first time)...");
emitter.emit("message", "Hello World");

// 🔹 Remove one listener
emitter.off("message", listener1);

// 🔹 Emit event again
console.log("\nEmitting event (after removing listener1)...");
emitter.emit("message", "Hello Again");