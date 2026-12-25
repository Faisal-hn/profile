---
name: Auth service cold starts eliminated
year: "2024–Present"
tech: Java, HikariCP, Kafka
outcome: "Load on a 2-core instance fell from about 80 to about 3."
featured: true
kind: highlight
section: backend
visual: load
order: 9
---

Warmed connection pools and removed lock contention that had slowed APIs to 30 seconds after deploys.
