const { Kafka, logLevel } = require("kafkajs");

const kafka = new Kafka({
  clientId: "rider-updates-app",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
  logLevel: logLevel.NOTHING,
});

module.exports = { kafka };

