"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const os_1 = __importDefault(require("os"));
class MemoryRequestTracker {
    count = 0;
    record() {
        this.count++;
    }
    total() {
        return this.count;
    }
}
const LISTEN_PORT = process.env.PING_LISTEN_PORT || 3000;
const SERVER_ID = process.env.INSTANCE_ID || os_1.default.hostname();
const tracker = new MemoryRequestTracker();
const server = http_1.default.createServer((req, res) => {
    tracker.record();
    if (req.url === "/ping" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ headers: req.headers }));
    }
    if (req.url === "/stats" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            requests: tracker.total(),
            uptime: Math.floor(process.uptime()),
            instanceId: SERVER_ID,
        }));
    }
    res.writeHead(404).end();
});
server.listen(LISTEN_PORT, () => {
    console.log(`Server running on port ${LISTEN_PORT}`);
});
//# sourceMappingURL=index.js.map