import http from "http";
import os from "os";

interface CounterStore {
  increment(): void;
  getCount(): number;
}

class InMemoryCounterStore implements CounterStore {
  private count = 0;

  increment() {
    this.count++;
  }

  getCount() {
    return this.count;
  }
}

const PORT = process.env.PING_LISTEN_PORT || 3000;
const INSTANCE_ID = process.env.INSTANCE_ID || os.hostname();
const store = new InMemoryCounterStore();

const server = http.createServer((req, res) => {
  store.increment();

  if (req.url === "/ping" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ headers: req.headers }));
  }

  if (req.url === "/stats" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        requests: store.getCount(),
        uptime: Math.floor(process.uptime()),
        instanceId: INSTANCE_ID,
      }),
    );
  }

  res.writeHead(404).end();
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
