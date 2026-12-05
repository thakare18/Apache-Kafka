# Kafka Rider Updates

A small, practical Apache Kafka project that demonstrates an event-driven delivery-tracking flow with Node.js and KafkaJS.

`producer → rider-updates topic (2 partitions) → consumer group`

## What this demonstrates

- Kafka broker running locally through Docker Compose (modern KRaft mode; no ZooKeeper required)
- Topic creation with two partitions
- A producer that routes **north** and **south** updates to different partitions
- Consumer groups: consumers in the same group share work; consumers in different groups each receive the event stream
- JSON events and clean resource shutdown

## Prerequisites

- Node.js 18+
- Docker Desktop

## Run locally

```bash
docker compose up -d
npm install
npm run topic:create
```

Open three terminals in the project directory.

```bash
# Terminal 1: first consumer in the operations group
npm run consumer:ops

# Terminal 2: second consumer in the same group (work is shared by partition)
node src/consumer.js operations-team

# Terminal 3: producer
npm run producer
```

Send updates from the producer terminal:

```text
> tony north
> priya south
```

To see the same events independently, start a consumer with another group:

```bash
node src/consumer.js analytics-team
```

Stop Kafka when finished:

```bash
docker compose down
```

## Key concepts

| Concept | In this project |
| --- | --- |
| Topic | `rider-updates` is the event stream. |
| Partition | `north` goes to partition 0 and `south` to partition 1, enabling parallel processing. |
| Producer | Reads a rider update and publishes it to Kafka. |
| Consumer group | Consumers with the same group ID divide partitions between themselves. |
| Offset | Kafka tracks how far a consumer group has read in each partition. |

## Project structure

```text
src/
  client.js     # shared Kafka client configuration
  admin.js      # creates the topic
  producer.js   # publishes rider-location events
  consumer.js   # consumes events under a group ID
docker-compose.yml
```

## Useful GitHub description

> Event-driven rider-location update demo built with Apache Kafka, Docker, Node.js, and KafkaJS. Covers partitions, producers, consumers, and consumer groups.

