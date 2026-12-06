const { kafka } = require("./client");

const TOPIC = "rider-updates";

async function init() {
  const admin = kafka.admin();

  try {
    console.log("Connecting admin...");
    await admin.connect();

    const created = await admin.createTopics({
      waitForLeaders: true,
      topics: [{ topic: TOPIC, numPartitions: 2, replicationFactor: 1 }],
    });

    console.log(created ? `Topic created: ${TOPIC}` : `Topic already exists: ${TOPIC}`);
  } finally {
    await admin.disconnect();
    console.log("Admin disconnected.");
  }
}

init().catch((error) => {
  console.error("Could not create topic:", error);
  process.exitCode = 1;
});

