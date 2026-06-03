"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const os_1 = __importDefault(require("os"));
class InMemoryCounterStore {
    count = 0;
    increment() {
        this.count++;
    }
    getCount() {
        return this.count;
    }
}
const PORT = process.env.PING_LISTEN_PORT || 3000;
const INSTANCE_ID = process.env.INSTANCE_ID || os_1.default.hostname();
const store = new InMemoryCounterStore();
const server = http_1.default.createServer((req, res) => {
    // Le compteur s'incrémente à CHAQUE requête (/ping compris)
    store.increment();
    if (req.url === "/ping" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ headers: req.headers }));
    }
    if (req.url === "/stats" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
            requests: store.getCount(),
            uptime: Math.floor(process.uptime()),
            instanceId: INSTANCE_ID,
        }));
    }
    // Fallback 404
    res.writeHead(404).end();
});
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map