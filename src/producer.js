const readline = require("node:readline");
const { kafka } = require("./client");

const TOPIC = "rider-updates";
const locationPartitions = { north: 0, south: 1 };

async function init() {
  const producer = kafka.producer();
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  await producer.connect();
  console.log("Producer connected.");
  console.log("Enter updates as: <riderName> <north|south>  (example: tony north)");

  rl.setPrompt("> ");
  rl.prompt();

  rl.on("line", async (line) => {
    const [name, location] = line.trim().split(/\s+/);
    const normalizedLocation = location?.toLowerCase();

    if (!name || !locationPartitions.hasOwnProperty(normalizedLocation)) {
      console.log("Invalid input. Example: tony north");
      rl.prompt();
      return;
    }

    try {
      await producer.send({
        topic: TOPIC,
        messages: [{
          partition: locationPartitions[normalizedLocation],
          key: normalizedLocation,
          value: JSON.stringify({ name, location: normalizedLocation, updatedAt: new Date().toISOString() }),
        }],
      });
      console.log(`Update published for ${name} in ${normalizedLocation}.`);
    } catch (error) {
      console.error("Could not publish update:", error.message);
    }

    rl.prompt();
  });

  rl.on("close", async () => {
    await producer.disconnect();
    console.log("Producer disconnected.");
  });
}

init().catch((error) => {
  console.error("Could not start producer:", error);
  process.exitCode = 1;
});

