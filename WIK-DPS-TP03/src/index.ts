import http from "http";
import os from "os";

interface RequestTracker {
  record(): void;
  total(): number;
}

class MemoryRequestTracker implements RequestTracker {
  private count = 0;

  record() {
    this.count++;
  }

  total() {
    return this.count;
  }
}

const LISTEN_PORT = process.env.PING_LISTEN_PORT || 8080;
const SERVER_ID = process.env.INSTANCE_ID || os.hostname();
const tracker = new MemoryRequestTracker();

const server = http.createServer((req, res) => {
  tracker.record();

  if (req.url === "/ping" && req.method === "GET") {
    console.log(`[ping] hostname: ${os.hostname()}`);
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ headers: req.headers }));
  }

  if (req.url === "/stats" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        requests: tracker.total(),
        uptime: Math.floor(process.uptime()),
        instanceId: SERVER_ID,
      }),
    );
  }

  res.writeHead(404).end();
});

server.listen(LISTEN_PORT, () => {
  console.log(`Server running on port ${LISTEN_PORT}`);
});
