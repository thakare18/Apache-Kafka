const { kafka } = require("./client");

const TOPIC = "rider-updates";
const groupId = process.argv[2];

if (!groupId) {
  console.error("Usage: node src/consumer.js <group-id>");
  process.exit(1);
}

async function init() {
  const consumer = kafka.consumer({ groupId });

  await consumer.connect();
  await consumer.subscribe({ topic: TOPIC, fromBeginning: true });

  console.log(`Consumer ready. Group: ${groupId}`);
  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      console.log(`[${groupId}] partition=${partition}`, JSON.parse(message.value.toString()));
    },
  });
}

init().catch((error) => {
  console.error("Could not start consumer:", error);
  process.exitCode = 1;
});

