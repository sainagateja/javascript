class Queue {
  constructor() {
    this.queue = [];
    this.running = false;
  }

  async add(task) {
    this.queue.push(task);
    if (!this.running) this.run();
  }

  async run() {
    this.running = true;

    while (this.queue.length) {
      await this.queue.shift()();
    }

    this.running = false;
  }
}

// 🔹 Helper function to create async tasks
function createTask(name, delay) {
  return async () => {
    console.log(`Task ${name} started`);
    await new Promise(resolve => setTimeout(resolve, delay));
    console.log(`Task ${name} finished`);
  };
}

// 🔹 Create queue
const taskQueue = new Queue();

// 🔹 Add tasks
taskQueue.add(createTask("A", 1000));
taskQueue.add(createTask("B", 500));
taskQueue.add(createTask("C", 800));